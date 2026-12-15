import assert from "node:assert/strict";
import { test } from "node:test";
import { apurar, distribuicaoExata, simular } from "../core/modelo.ts";
import { sensibilidade } from "../core/sensibilidade.ts";

test("variar k reclassifica uma única amostra em todos os limiares, incluindo a cauda sem acertos", () => {
  const exata = distribuicaoExata(12, 0.45);
  const contagens = simular(12, 0.45, 5000, 2026);
  const antes = contagens.slice();
  const pontos = sensibilidade(exata, contagens, { eixo: "k", lambda: 0.8 });
  assert.equal(pontos.length, 12);
  pontos.forEach((ponto, i) => {
    assert.deepEqual(ponto, { valor: i + 1, ...apurar(exata, antes, i + 1, 0.8) });
  });
  assert.equal(pontos[7].acertos, 539);
  assert.equal(pontos[11].frequencia, 0);
  assert.ok(pontos[11].p > 0);
  assert.deepEqual(contagens, antes);
});

test("variar λ mantém o setor, a referência e os acertos em cada passo do controle", () => {
  const exata = distribuicaoExata(12, 0.45);
  const contagens = simular(12, 0.45, 5000, 2026);
  for (const k of [8, 12]) {
    const pontos = sensibilidade(exata, contagens, { eixo: "lambda", k });
    assert.equal(pontos.length, 201);
    pontos.forEach((ponto, i) => {
      const valor = (i - 100) / 20;
      assert.deepEqual(ponto, { valor, ...apurar(exata, contagens, k, valor) });
      if (i > 0) assert.ok(ponto.q > pontos[i - 1].q);
    });
    assert.equal(pontos[100].q, pontos[100].p);
  }
});
