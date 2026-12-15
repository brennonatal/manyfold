import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { conferirRelacoes } from "../src/relacoes.ts";

const raiz = fileURLToPath(new URL("../../knowledge/", import.meta.url));
const indice = join(raiz, "INDEX.md");
const notas = new Map();
const posicoes = new Set();

for (const arquivo of globSync("*/*.md", { cwd: raiz }).sort()) {
  const fonte = readFileSync(join(raiz, arquivo), "utf8");
  const cabecalho = fonte.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!cabecalho) throw new Error(`Metadados ausentes em ${arquivo}`);
  const nota = parse(cabecalho[1]);
  if (nota.id !== basename(arquivo, ".md")) throw new Error(`ID incompatível com ${arquivo}`);
  if (notas.has(nota.id)) throw new Error(`ID repetido em ${arquivo}`);
  const posicao = `${nota.capitulo}/${nota.ordem}`;
  if (posicoes.has(posicao)) throw new Error(`Posição repetida em ${arquivo} (${posicao})`);
  posicoes.add(posicao);
  notas.set(nota.id, { ...nota, caminho: arquivo.split(sep).join("/") });
}

const linhas = [
  "# Mapa de assuntos",
  "",
  "Mudança de medida → [hipótese](hipoteses/intencao-externa.md) → [fórmula](modelos/mudanca-de-medida.md) → [cálculo](../core/modelo.ts) → [teste](../tests/modelo.test.ts) → [interface](../web/src/labs/Medida.svelte) em `#laboratorio-medida`.",
  "",
];
const ids = new Set(notas.keys());
for (const nota of notas.values()) {
  conferirRelacoes(nota.id, nota.relacoes, ids);
  linhas.push(`- [${nota.titulo}](${nota.caminho}) — ${nota.resumo}`);
}

const texto = linhas.join("\n") + "\n";
if (process.argv.includes("--check")) {
  if (!existsSync(indice) || readFileSync(indice, "utf8") !== texto) {
    throw new Error("knowledge/INDEX.md desatualizado. Execute npm run index em web/.");
  }
} else {
  writeFileSync(indice, texto);
}
console.log(`Índice atualizado com ${notas.size} entradas.`);
