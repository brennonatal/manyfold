import assert from "node:assert/strict";
import { test } from "node:test";
import {
  apurar,
  distribuicaoExata,
  distribuicoes,
  executar,
  medidaInclinada,
  probabilidadeDoSetor,
  simular,
} from "../core/modelo.ts";

const exemplo = { T: 12, r: 0.45, k: 8, N: 5000, semente: 2026, lambda: 0.8 };

function perto(valor: number, esperado: number) {
  assert.ok(Math.abs(valor - esperado) < 1e-14, `${valor} ≠ ${esperado}`);
}

test("cada passo preserva a massa e segue a distribuição binomial", () => {
  for (const r of [0, 0.05, 0.45, 0.5, 0.95, 1]) {
    const linhas = distribuicoes(30, r);
    assert.equal(linhas.length, 31);
    linhas.forEach((linha, t) => {
      assert.equal(linha.length, t + 1);
      perto(linha.reduce((a, b) => a + b, 0), 1);
      let combinacoes = 1;
      linha.forEach((massa, s) => {
        perto(massa, combinacoes * r ** s * (1 - r) ** (t - s));
        combinacoes *= (t - s) / (s + 1);
      });
    });
  }
});

test("inclinação binária normalizada, mesmo suporte e identidade em λ = 0", () => {
  for (const p of [0, 1e-25, 0.1, 0.7, 1]) {
    assert.equal(medidaInclinada(p, 0), p);
    for (const lambda of [-5, -1, 0, 0.8, 5]) {
      const q = medidaInclinada(p, lambda);
      const complemento = medidaInclinada(1 - p, -lambda);
      perto(q + complemento, 1);
      assert.equal(q === 0, p === 0);
      assert.equal(q === 1, p === 1);
    }
  }
  assert.equal(medidaInclinada(0, 1000), 0);
  assert.equal(medidaInclinada(1, -1000), 1);
  assert.equal(medidaInclinada(0.5, 1000), 1);
});

test("exemplos analíticos do caderno com p = 10%", () => {
  const tabela = [-1, 0, 0.8, 2].map((lambda) => (100 * medidaInclinada(0.1, lambda)).toFixed(1));
  assert.deepEqual(tabela, ["3.9", "10.0", "19.8", "45.1"]);
});

test("Mulberry32 reproduz o histograma original de abd172b", () => {
  const { T, r, N, semente } = exemplo;
  const contagens = simular(T, r, N, semente);
  assert.deepEqual(contagens, [5, 47, 146, 450, 865, 1107, 1071, 770, 376, 135, 22, 6, 0]);
  assert.notDeepEqual(simular(T, r, N, semente + 1), contagens);
  assert.deepEqual(simular(T, r, N, semente), contagens);
  const resultado = executar(exemplo);
  perto(resultado.p, 0.111739976340315);
  assert.equal(resultado.acertos, 539);
  assert.equal(resultado.frequencia, 0.1078);
  perto(resultado.q, 0.21872875610842943);
});

test("mudar k e λ preserva a amostra, inclusive no evento raro sem acertos", () => {
  const { T, r, N, semente, k, lambda } = exemplo;
  const exata = distribuicaoExata(T, r);
  const contagens = simular(T, r, N, semente);
  const raro = apurar(exata, contagens, T, lambda);
  assert.equal(raro.acertos, 0);
  assert.equal(raro.frequencia, 0);
  perto(raro.p, r ** T);
  perto(raro.q, 0.00015344369666675615);
  const nulo = apurar(exata, contagens, k, 0);
  assert.equal(nulo.q, nulo.p);
  assert.deepEqual(apurar(exata, contagens, k, lambda), executar(exemplo));
  assert.equal(probabilidadeDoSetor(exata, 0), 1);
  assert.equal(probabilidadeDoSetor(exata, T + 1), 0);
});

test("eventos extremos mantêm probabilidades no intervalo unitário", () => {
  for (const r of [0, 0.05, 0.95, 1]) {
    for (const k of [1, 30]) {
      const { p, q } = executar({ ...exemplo, T: 30, r, k, lambda: -5 });
      assert.ok(p >= 0 && p <= 1 && q >= 0 && q <= 1);
      if (r > 0) assert.ok(p > 0 && q > 0);
    }
  }
});
