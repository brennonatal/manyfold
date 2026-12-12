import { getCollection, render } from "astro:content";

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
  ["top", "Caderno"],
  ["atlas", "Atlas"],
  ["laboratorio-monte-carlo", "Laboratório"],
  ["experimentos", "Experimentos"],
  ["diario", "Diário de pesquisa"],
];

export const numero = (n: number) => String(n).padStart(2, "0");

export async function compor() {
  const notas = await getCollection("notas");
  const secoes = [...capitulos, ["experimentos"], ["diario"]].map(([id]) => id);

  for (const { data } of notas) {
    if (!secoes.includes(data.capitulo)) throw Error("Capítulo desconhecido em " + data.id);
  }
  const unidades = await Promise.all(notas.map(async (nota) => ({
    ...nota.data,
    Content: (await render(nota)).Content,
  })));
  const secao = (id: string) => {
    const partes = unidades.filter(item => item.capitulo === id).sort((a,b) => a.ordem - b.ordem);
    if (!partes.length) throw Error("Seção vazia: " + id);
    return partes;
  };
  return { secao, mapa: secoes.flatMap(secao) };
}
