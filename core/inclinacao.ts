import { probabilidadeDoSetor } from "./modelo.ts";

// Na inclinação binária, todos os estados do mesmo lado do limiar
// recebem o mesmo fator. A distribuição de entrada é a exata.
export function distribuicaoInclinada(exata: number[], k: number, lambda: number): number[] {
  const p = probabilidadeDoSetor(exata, k);
  if (lambda === 0 || p === 0 || k <= 0) return exata.slice();
  const dentro = Math.exp(Math.min(0, lambda));
  const fora = Math.exp(Math.min(0, -lambda));
  // Somar também a cauda esquerda sem subtrair de 1 preserva massas
  // pequenas quando a probabilidade do setor arredonda para 1.
  const complemento = exata.slice(0, k).reduce((soma, massa) => soma + massa, 0);
  if (complemento === 0) return exata.slice();
  const normalizador = p * dentro + complemento * fora;
  return exata.map((massa, s) => massa * (s >= k ? dentro : fora) / normalizador);
}
