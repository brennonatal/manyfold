import type { Parametros } from "./modelo.ts";

const eixos = ["k", "semente", "lambda", "N", "r", "T"] as const;

// Cada série varia uma dimensão e fixa as outras cinco. Arquivos com os
// mesmos parâmetros continuam disponíveis, sem contar como réplicas.
export function seriesComparaveis<T extends { parametros: Parametros }>(registros: readonly T[]) {
  const series: { eixo: keyof Parametros; itens: T[] }[] = [];
  const incluidos = new Set<T>();
  for (const eixo of eixos) {
    const fixos = eixos.filter(chave => chave !== eixo);
    const grupos = new Map<string, T[]>();
    for (const item of registros) {
      const chave = fixos.map(campo => item.parametros[campo]).join("/");
      const itens = grupos.get(chave) ?? [];
      itens.push(item);
      grupos.set(chave, itens);
    }
    for (const itens of grupos.values()) {
      if (new Set(itens.map(item => item.parametros[eixo])).size < 2) continue;
      itens.sort((a, b) => a.parametros[eixo] - b.parametros[eixo]);
      series.push({ eixo, itens });
      itens.forEach(item => incluidos.add(item));
    }
  }
  for (const item of registros) {
    if (!incluidos.has(item)) series.push({ eixo: "k", itens: [item] });
  }
  return series;
}

// Sob a referência e com trajetórias independentes, a contagem é binomial.
// log1p preserva eventos raros mesmo quando 1 - p arredonda para 1.
export function acertosNaReferencia(p: number, N: number) {
  return { media: N * p, nenhum: Math.exp(N * Math.log1p(-p)) };
}
