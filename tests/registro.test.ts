import assert from "node:assert/strict";
import { test } from "node:test";
import { lerCenario, lerRegistro, PADRAO, registrar, urlCenario } from "../core/registro.ts";

const pagina = "http://localhost:4321/?origem=teste#modelo";
const padrao = registrar(PADRAO);

test("registro conserva parâmetros e resultados mesmo após novas interações", () => {
  const parametros = { ...PADRAO };
  const resultados = { ...padrao.resultados };
  const salvo = registrar(parametros, resultados);
  parametros.k = 12;
  resultados.acertos = 0;
  assert.deepEqual(salvo, padrao);
  assert.equal(salvo.resultados.acertos, 539);
  assert.ok(Object.isFrozen(salvo.parametros) && Object.isFrozen(salvo.resultados));
});

test("URL e JSON reproduzem o mesmo cenário, inclusive os extremos dos controles", () => {
  for (const parametros of [
    PADRAO,
    { ...PADRAO, k: 12 },
    { T: 4, r: 0.29, k: 1, N: 100, semente: 0, lambda: -0.05 },
    { T: 30, r: 0.95, k: 30, N: 20000, semente: 4294967295, lambda: 5 },
    { T: 30, r: 0.05, k: 30, N: 20000, semente: 2026, lambda: -5 },
  ]) {
    const salvo = registrar(parametros);
    const link = urlCenario(pagina, parametros);
    assert.equal(new URL(link).hash, "#laboratorio-monte-carlo");
    assert.equal(new URL(link).searchParams.has("origem"), false);
    assert.deepEqual(lerCenario(link), parametros);
    assert.deepEqual(lerRegistro(JSON.stringify(salvo)), salvo);
  }
});

test("URL distingue leitura normal de cenário incompleto, ambíguo ou incompatível", () => {
  assert.equal(lerCenario(pagina), null);
  assert.throws(() => urlCenario("data:text/plain,exemplo", PADRAO), /Protocolo/);
  assert.deepEqual(lerCenario(urlCenario("file:///web/index.html", PADRAO)), PADRAO);
  const link = urlCenario(pagina, PADRAO);
  assert.throws(() => lerCenario(link.replace("versao=1", "versao=2")), /incompatível/);
  assert.throws(() => lerCenario(link.replace("codigo=", "codigo=outra")), /incompatível/);
  assert.throws(() => lerCenario(link.replace("T=12", "")), /ausentes/);
  assert.throws(() => lerCenario(link.replace("T=12", "T=12&T=13")), /repetidos/);
  for (const valor of ["", "NaN", "Infinity", "1e3", "0x10", "12x", "500000"]) {
    assert.throws(() => lerCenario(link.replace("T=12", "T=" + valor)), /Parâmetro T/);
  }
});

test("parâmetros externos precisam respeitar faixas, tipos e passos dos controles", () => {
  for (const alteracao of [
    { T: 3 },
    { T: 31 },
    { T: 12.2 },
    { r: 0 },
    { r: 0.951 },
    { r: 0.455 },
    { k: 0 },
    { k: 13 },
    { N: 0 },
    { N: 120 },
    { N: 1e9 },
    { semente: -1 },
    { semente: 2 ** 32 },
    { semente: "2026" },
    { lambda: 1.01 },
    { lambda: -6 },
    { lambda: 6 },
    { lambda: null },
  ]) {
    const parametros = { ...PADRAO, ...alteracao };
    assert.throws(() => lerRegistro(JSON.stringify({ ...padrao, parametros })), /Parâmetro/);
  }
});

test("JSON recusa campos adulterados, versões desconhecidas e proveniência incompatível", () => {
  for (const texto of ["{", "null", "[]", "{}"]) {
    assert.throws(() => lerRegistro(texto), /JSON inválido|Campos/);
  }
  for (const alteracao of [
    { versao: 2 },
    { codigo: "manyfold/0" },
    { origem: "observação" },
    { algoritmo: "outro" },
    { resultados: null },
    { extra: 1 },
    { parametros: { ...PADRAO, lambda: undefined } },
  ]) {
    assert.throws(() => lerRegistro(JSON.stringify({ ...padrao, ...alteracao })), /incompatível|Campos/);
  }
});

test("reexecução detecta resultados alterados, sem tratar uma cauda positiva como zero", () => {
  const raro = registrar({ ...PADRAO, T: 30, r: 0.05, k: 30 });
  assert.ok(raro.resultados.p > 0 && raro.resultados.p < 1e-12);
  for (const salvo of [padrao, raro]) {
    for (const [campo, valor] of Object.entries(salvo.resultados)) {
      const resultados = { ...salvo.resultados, [campo]: valor === 0 ? 1 : 0 };
      assert.throws(() => lerRegistro(JSON.stringify({ ...salvo, resultados })), /não confere/);
    }
    const resultados = { ...salvo.resultados, q: salvo.resultados.q * (1 + Number.EPSILON) };
    assert.deepEqual(lerRegistro(JSON.stringify({ ...salvo, resultados })), salvo);
  }
});
