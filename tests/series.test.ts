import assert from "node:assert/strict";
import { test } from "node:test";
import { PADRAO } from "../core/registro.ts";
import { acertosNaReferencia, seriesComparaveis } from "../core/series.ts";

test("as séries ordenam um parâmetro sem misturar contextos ou alterar os registros", () => {
  const a = { parametros: { ...PADRAO, k: 12 } };
  const b = { parametros: PADRAO };
  const c = { parametros: { ...PADRAO, semente: 101 } };
  const d = { parametros: { ...PADRAO, r: 0.2, lambda: 0 } };
  const e = { parametros: { ...PADRAO, lambda: 0 } };
  const f = { parametros: { ...PADRAO, T: 7, k: 4 } };
  const registros = Object.freeze([a, b, c, d, e, f]);
  assert.deepEqual(seriesComparaveis(registros), [
    { eixo: "k", itens: [b, a] },
    { eixo: "semente", itens: [c, b] },
    { eixo: "lambda", itens: [e, b] },
    { eixo: "r", itens: [d, e] },
    { eixo: "k", itens: [f] },
  ]);
  assert.deepEqual(seriesComparaveis([a, { ...a }]).map(s => s.itens.length), [1, 1]);
});

test("a chance de zero acertos usa a referência exata, inclusive em eventos raros", () => {
  assert.deepEqual(acertosNaReferencia(0, 5000), { media: 0, nenhum: 1 });
  assert.deepEqual(acertosNaReferencia(1, 5000), { media: 5000, nenhum: 0 });
  const p = 0.45 ** 12;
  const { media, nenhum } = acertosNaReferencia(p, 5000);
  assert.equal(media, 5000 * p);
  assert.ok(Math.abs(nenhum - (1 - p) ** 5000) < 1e-12);
  assert.ok(nenhum > 0.70 && nenhum < 0.71);
  assert.ok(acertosNaReferencia(1e-18, 20000).nenhum < 1);
});
