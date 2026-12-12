import assert from "node:assert/strict";
import { test } from "node:test";
import { distribuicaoInclinada } from "../core/inclinacao.ts";
import { distribuicaoExata, medidaInclinada, probabilidadeDoSetor } from "../core/modelo.ts";

test("a inclinação por estado preserva o suporte, a massa e o total analítico do setor", () => {
  for (const r of [0, 0.05, 0.45, 0.95, 1]) {
    const exata = distribuicaoExata(30, r);
    const original = exata.slice();
    for (const k of [0, 1, 8, 30, 31]) {
      const p = probabilidadeDoSetor(exata, k);
      assert.deepEqual(distribuicaoInclinada(exata, k, 0), exata);
      for (const lambda of [-5, 0.8, 5]) {
        const inclinada = distribuicaoInclinada(exata, k, lambda);
        const total = inclinada.reduce((soma, massa) => soma + massa, 0);
        assert.ok(Math.abs(total - 1) < 1e-14);
        const q = medidaInclinada(p, lambda);
        // A expressão binária calcula o complemento por 1 - p e pode perder
        // precisão perto de 1. Use a tolerância relativa dos registros.
        assert.ok(Math.abs(probabilidadeDoSetor(inclinada, k) - q) <= 1e-12 * q);
        inclinada.forEach((massa, s) => assert.equal(massa > 0, exata[s] > 0));
      }
    }
    assert.deepEqual(exata, original);
  }
});

test("a inclinação multiplica por exp(λ) a razão entre um estado do setor e um de fora", () => {
  const exata = distribuicaoExata(12, 0.45);
  const inclinada = distribuicaoInclinada(exata, 8, 0.8);
  const fator = (s: number) => inclinada[s] / exata[s];
  assert.ok(Math.abs(fator(12) / fator(7) - Math.exp(0.8)) < 1e-14);
  assert.ok(Math.abs(fator(8) - fator(12)) < 1e-14);
});
