import { getCollection, render } from "astro:content";
import { z } from "astro/zod";
import { createHash } from "node:crypto";
import { load } from "cheerio";
import { parse } from "yaml";
import { lerHistorico } from "./historico-git";
import { conferirRelacoes } from "./relacoes";
import autoria from "../../knowledge/autoria.yaml?raw";
import estado from "../../knowledge/STATE.md?raw";
import { lerRegistro } from "../../core/registro";

// IDs e títulos publicados na primeira edição. O número no sumário segue a posição.
export const capitulos = [
  ["resumo", "Resumo"],
  ["problema", "Problema de pesquisa", "1. Problema de pesquisa"],
  ["modelo", "Modelo matemático", "2. Modelo matemático de referência"],
  ["intencao", "Intenção externa", "3. Extensão hipotética: intenção externa"],
  ["conceitos", "Conceitos e hipóteses", "4. Tradução dos conceitos do Transurfing"],
  ["arquitetura", "Arquitetura computacional", "5. Arquitetura computacional"],
  ["experimento", "Investigação empírica", "6. Protocolo de investigação empírica"],
  ["roadmap", "Programa e limites", "7. Programa de pesquisa e limites"],
  ["referencias", "Referências"],
];

export const areas = [
  ["inicio", "Visão geral", "inicio"],
  ["top", "Conhecimento", "livro"],
  ["atlas", "Atlas", "atlas"],
  ["laboratorio-monte-carlo", "Laboratório", "lab"],
  ["experimentos", "Experimentos", "grafico"],
  ["biblioteca", "Biblioteca", "biblioteca"],
  ["diario", "Linha do tempo", "tempo"],
] as const;

export const tipos = {
  conceito: "Conceito", modelo: "Modelo", hipotese: "Hipótese",
  experimento: "Experimento", decisao: "Decisão", referencia: "Referência",
};

export async function fontes() {
  const [nota] = await getCollection("notas", ({ data }) => data.id === "bibliografia");
  if (!nota?.rendered?.html) throw Error("Bibliografia não renderizada");
  return load(nota.rendered.html);
}

const texto = z.string().trim().min(1);
export const pesquisa = z.object({
  atualizado: z.iso.date(), projeto: texto, fase: texto, pergunta: texto,
  foco: z.array(texto), destaque: texto,
  questoes: z.array(z.object({ texto, assunto: texto })), proximo: texto,
}).strict().parse(parse(estado.split(/^---\s*$/m)[1]));

export function dataCurta(data: string) {
  return new Date(data).toLocaleDateString("pt-BR", {
    timeZone: "UTC", day: "2-digit", month: "short", year: "numeric",
  });
}

const versao = (conteudo: string) => createHash("sha256").update(conteudo).digest("hex").slice(0,16);
const codigo = import.meta.glob<string>(["../../core/*.ts", "../../tests/*.ts"],
  { query: "?raw", import: "default", eager: true });
function lerCodigo(caminho: string) {
  const conteudo = codigo["../../" + caminho];
  if (!conteudo) throw Error("Implementação não encontrada: " + caminho);
  return conteudo;
}
const arquivos = import.meta.glob<string>("../../knowledge/experimentos/execucoes/*.json",
  { query: "?raw", import: "default", eager: true });
export const registros = Object.keys(arquivos)
  .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))
  .map(nome => ({
    id: "execucao-" + nome.split("/").pop()!.slice(0,-5),
    hash: versao(arquivos[nome]), ...lerRegistro(arquivos[nome]),
  }));
if (!registros.length) throw Error("Nenhuma execução registrada");

export const numero = (n: number) => String(n).padStart(2, "0");

export async function compor() {
  const notas = await getCollection("notas");
  const secoes = [...capitulos, ["experimentos"], ["diario"]].map(([id]) => id);

  const ids = new Set(notas.map(n => n.data.id));
  for (const { data } of notas) {
    conferirRelacoes(data.id, data.relacoes, ids);
    if (!secoes.includes(data.capitulo)) throw Error("Capítulo desconhecido em " + data.id);
  }
  const unidades = await Promise.all(notas.map(async (nota) => ({
    ...nota.data,
    hash: versao(JSON.stringify([nota.data, nota.body, nota.data.implementacao?.map(lerCodigo)])),
    caminho: nota.filePath!.split("knowledge/").pop()!,
    Content: (await render(nota)).Content,
  })));
  const secao = (id: string) => {
    const partes = unidades.filter(item => item.capitulo === id).sort((a,b) => a.ordem - b.ordem);
    if (!partes.length) throw Error("Seção vazia: " + id);
    return partes;
  };
  const mapa = secoes.flatMap(secao);
  function assunto(id: string) {
    const nota = mapa.find(n => n.id === id);
    if (!nota) throw Error("Assunto inexistente: " + id);
    return nota;
  }
  const projeto = assunto(pesquisa.projeto);
  const foco = pesquisa.foco.map(assunto);
  const caminhos = new Set(mapa.flatMap(nota => nota.implementacao ?? []));
  const fontesCodigo = Array.from(caminhos, caminho => ({ caminho, texto: lerCodigo(caminho) }));
  const destaque = registros.find(registro => registro.id === "execucao-" + pesquisa.destaque);
  if (!destaque) throw Error("Execução em destaque inexistente: " + pesquisa.destaque);
  for (const q of pesquisa.questoes) assunto(q.assunto);
  const historico = mapa.flatMap(({ id, tipo, historico }) =>
    (historico ?? []).map(marco => ({ ...marco, id, tipo })))
    .sort((a,b) => b.data.localeCompare(a.data));

  const revisoes = [
    { id: "inicio", titulo: "Estado da pesquisa", hash: versao(estado) },
    ...mapa.map(({ id, titulo, hash }) => ({ id, titulo, hash })),
    ...registros.map(({ id, hash, parametros: p }) => ({
      id, hash, titulo: `Execução · S${p.T} ≥ ${p.k} · semente ${p.semente}`,
    })),
  ];
  const creditos = z.record(z.string().regex(/^[0-9a-f]{40}$/), z.object({
    agente: texto.optional(), origem: texto.optional(), revisadoPor: texto.optional(),
  }).strict()).parse(parse(autoria) ?? {});
  const atividade = lerHistorico(mapa, registros.map(r => r.id), creditos);
  return { secao, mapa, projeto, foco, fontesCodigo, destaque, historico, revisoes, ...atividade };
}

export type Caderno = Awaited<ReturnType<typeof compor>>;
