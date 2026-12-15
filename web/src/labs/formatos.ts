import type { Registro } from "../../../core/registro";

export function numero(valor: number, casas = 1) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

export function percentual(p: number, casas = 3) {
  if (p > 0 && p < 1e-7) return (p * 100).toExponential(2).replace(".", ",") + "%";
  if (casas === 3 && p > 0.999995) return ">99,999%";
  return numero(p * 100, p > 0 && p < 0.001 ? 6 : casas) + "%";
}

export function erroAbsoluto(p: number, f: number) {
  const pontos = 100 * Math.abs(p - f);
  if (p === 1 && f === 1) return "≈ 0";
  if (pontos > 0 && pontos < 1e-6) return pontos.toExponential(2).replace(".", ",");
  return numero(pontos, pontos > 0 && pontos < 0.01 ? 6 : 2);
}

export function ficha({ codigo, versao, origem, algoritmo, parametros, resultados }: Registro) {
  const { T, r, k, N, semente, lambda } = parametros;
  const { p, acertos, frequencia, q } = resultados;
  return [
    "## Trajetórias e setores · " + codigo + " · registro v" + versao,
    origem + ". " + algoritmo + ".",
    "",
    `- S₀ = 0, T = ${T}, r = ${r}, setor S_T ≥ ${k}, N = ${N}, semente = ${semente}, λ = ${lambda}`,
    `- Referência exata p = ${p} (${percentual(p)})`,
    `- Monte Carlo sob a referência = ${acertos}/${N} (${percentual(frequencia, 2)})`,
    `- Inclinação exata q = ${q} (${percentual(q)})`,
    "",
    "k reclassifica a mesma amostra. λ impõe a mudança por definição. Não há validação empírica da intenção externa.",
    "",
    "Modelo e limites em knowledge/experimentos/setor-binomial.md, knowledge/modelos/mudanca-de-medida.md e knowledge/hipoteses/intencao-externa.md.",
    "Reprodução em core/modelo.ts, core/registro.ts e tests/modelo.test.ts (cd web && npm test).",
    "Interface em web/src/labs/Trajetorias.svelte, #laboratorio-monte-carlo.",
  ].join("\n");
}

export const esquerda = 48, direita = 622, topo = 14, base = 224;
export const largura = direita - esquerda;
export const y = (valor: number, maximo = 1) => topo + (base - topo) * (1 - valor / maximo);

export function tetoGrafico(pico: number) {
  if (pico === 0) return 1;
  const unidade = 10 ** Math.floor(Math.log10(pico));
  const passo = [1, 2, 3, 4, 6, 8].find(n => n * unidade >= pico) ?? 10;
  return Math.min(1, passo * unidade);
}
