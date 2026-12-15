import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";
import { rotulos } from "./relacoes.ts";

interface Nota { id: string; caminho: string; titulo: string; implementacao?: string[] }
interface Credito { agente?: string; origem?: string; revisadoPor?: string }
interface Entrega extends Credito {
  id: string; data: string; autor: string; titulo: string; arquivos: string[];
}
export interface Versao {
  id: string; texto: string; contexto: string;
}
const escopo = ["knowledge", "core", "tests", "web/src", "web/css", "web/scripts"];
const limite = 80;
const versoesPorNota = 8;

function entregas(git: Git, creditos: Record<string, Credito>): Entrega[] {
  const formato = "%x1e%H%x00%as%x00%an%x00%s%x00%(trailers:key=Agente,valueonly,separator=%x2C )%x00%(trailers:key=Revisado-por,valueonly,separator=%x2C )";
  const log = git(["log", "--topo-order", "--no-merges", "-n", String(limite), "--format=" + formato,
    "--name-only", "-z", "--no-renames", "--", ...escopo]).toString();
  const lista = log.split("\x1e").slice(1).map(linha => {
    const [id, data, autor, titulo, agente, revisadoPor, ...nomes] = linha.split("\0");
    const arquivos = nomes.map(n => n.replace(/^\n/, "")).filter(Boolean);
    return { id, data, autor, titulo, arquivos, agente, revisadoPor, ...creditos[id] };
  });
  const mudancas = git(["status", "--porcelain=v1", "--no-renames", "-z", "--untracked-files=all", "--", ...escopo]);
  const arquivos = mudancas.toString().split("\0").filter(Boolean).map(item => item.slice(3));
  if (arquivos.length) lista.unshift({
    id: "local", data: "", autor: "", titulo: "Alterações locais", arquivos, agente: "", revisadoPor: "",
  });
  return lista;
}

type Git = (args: string[], input?: string) => Buffer;

// Uma leitura para todas as notas. O tamanho informado pelo Git é em bytes, inclusive para acentos.
function lerObjetos(git: Git, pedidos: string[]) {
  const textos = new Map<string, string>();
  if (!pedidos.length) return textos;
  const bytes = git(["cat-file", "--batch"], pedidos.join("\n") + "\n");
  let inicio = 0;
  for (const pedido of pedidos) {
    const fim = bytes.indexOf(10, inicio);
    const [, tipo, tamanho] = bytes.toString("utf8", inicio, fim).split(" ");
    inicio = fim + 1;
    if (tipo === "missing") continue;
    if (tipo === "blob") textos.set(pedido, bytes.toString("utf8", inicio, inicio + Number(tamanho)));
    inicio += Number(tamanho) + 1;
  }
  return textos;
}

const nomes: Record<string, string> = {
  titulo: "Título", resumo: "Resumo", intuicao: "Intuição", esquema: "Etapa",
  implementacao: "Código", relacoes: "Relação", historico: "Marco", capitulo: "Capítulo",
  tipo: "Tipo", ordem: "Ordem", status: "Estado", id: "ID",
};
function descrever(item: unknown): string {
  if (item && typeof item === "object") {
    if ("passo" in item && "detalhe" in item) return [item.passo, item.detalhe].join(" · ");
    if ("alvo" in item && "tipo" in item && "motivo" in item) {
      const tipo = item.tipo as keyof typeof rotulos;
      return [rotulos[tipo]?.direta ?? tipo, item.alvo, item.motivo].join(" · ");
    }
    if ("data" in item && "titulo" in item && "resumo" in item) {
      return [item.data, item.titulo, item.resumo].join(" · ");
    }
    return JSON.stringify(item);
  }
  return String(item);
}

// Agrupe por campo para que reordenar o YAML não pareça uma revisão do texto.
export function separarNota(fonte: string) {
  const bruto = fonte.replaceAll("\r\n", "\n").trim();
  const partes = bruto.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (partes) {
    try {
      const dados = parse(partes[1]);
      const linhas = Object.keys(dados).sort().flatMap(chave => {
        const valor = dados[chave];
        return (Array.isArray(valor) ? valor : [valor]).map(item => (nomes[chave] ?? chave) + " · " + descrever(item));
      });
      // A classificação da Biblioteca faz parte do contexto, não da citação.
      const texto = bruto.slice(partes[0].length).trim().replace(
        /<div class="ref" id="ref-(\d+)"(?: data-tipo="([^"]+)")?>/g,
        (_, numero, tipo) => {
          if (tipo) linhas.push("Fonte [" + numero + "] · " + tipo);
          return "Referência [" + numero + "]";
        });
      return { texto, contexto: linhas.join("\n") };
    } catch { /* Uma edição antiga pode ter outro formato de cabeçalho. */ }
  }
  return { texto: bruto, contexto: "" };
}

function acompanharNotas(git: Git, lista: Entrega[], mapa: Nota[], raiz: string) {
  const pedidos = mapa.map(nota => {
    const caminho = "knowledge/" + nota.caminho;
    const edicoes = lista.filter(e => e.arquivos.includes(caminho)).slice(0, versoesPorNota);
    return { nota, caminho, edicoes };
  });
  const objetos = lerObjetos(git, pedidos.flatMap(({ caminho, edicoes }) =>
    edicoes.filter(e => e.id !== "local").map(e => e.id + ":" + caminho)));
  const historico: Record<string, Versao[]> = {};
  for (const { nota, caminho, edicoes } of pedidos) {
    const versoes: Versao[] = [];
    const atual = readFileSync(resolve(raiz, caminho), "utf8");
    for (const { id } of edicoes) {
      const fonte = id === "local" ? atual : objetos.get(id + ":" + caminho);
      if (fonte === undefined) break; // Não atravesse a remoção de uma nota.
      versoes.push({ id, ...separarNota(fonte) });
    }
    // O primeiro registro pode ser anterior à janela ou a uma resolução de merge.
    const presente = separarNota(atual);
    if (versoes[0]?.texto !== presente.texto || versoes[0]?.contexto !== presente.contexto) {
      versoes.unshift({ id: "atual", ...presente });
    }
    historico[nota.id] = versoes;
  }
  return historico;
}

function resumir(entrega: Entrega, mapa: Nota[], registros: string[]) {
  const { arquivos, ...info } = entrega;
  const notas = mapa.filter(n => arquivos.includes("knowledge/" + n.caminho)).map(n => n.id);
  const execucoes = registros.filter(id => arquivos.includes("knowledge/experimentos/execucoes/" + id.slice(9) + ".json"));
  const codigo = mapa.filter(n => n.implementacao?.some(c => arquivos.includes(c))).map(n => n.id);
  const secoes = [
    arquivos.includes("knowledge/STATE.md") && "Estado da pesquisa",
    arquivos.some(c => c.startsWith("core/")) && "Cálculos",
    arquivos.some(c => c.startsWith("tests/")) && "Testes",
    arquivos.some(c => c.startsWith("web/")) && "Interface",
  ].filter(Boolean);
  return { ...info, notas, execucoes, codigo, secoes, total: arquivos.length };
}

export function lerHistorico(mapa: Nota[], registros: string[], creditos: Record<string, Credito>,
  raiz = resolve(process.cwd(), "..")) {
  const git: Git = (args, input) => execFileSync("git", ["--no-optional-locks", ...args], {
    cwd: raiz, input, maxBuffer: 32 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"],
  });
  try {
    const lista = entregas(git, creditos);
    const versoes = acompanharNotas(git, lista, mapa, raiz);
    return { versoes, entregas: lista.map(e => resumir(e, mapa, registros)) };
  } catch (erro) {
    // Uma distribuição do código-fonte pode vir sem Git ou sem a pasta .git.
    const falha = erro as NodeJS.ErrnoException & { status?: number };
    if (falha.code !== "ENOENT" && falha.status !== 128) throw erro;
    return { versoes: {} as Record<string, Versao[]>, entregas: [] };
  }
}
