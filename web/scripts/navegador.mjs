// Exercita o mesmo build publicado pela prévia local e aberto diretamente do disco.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { lerRegistro, lerCenario, PADRAO } from "../../core/registro.ts";

const enderecos = [process.env.PREVIA ?? "http://127.0.0.1:4321/", new URL("../dist/index.html", import.meta.url).href];
const navegador = await chromium.launch();
const erros = [];
const paineis = ["top", "atlas", "laboratorio-monte-carlo", "laboratorio-medida", "experimentos", "diario"];
const visiveis = paineis.map(id => `#${id}:visible`).join(", ");

async function conferir(url, width, js) {
  const p = await navegador.newPage({
    javaScriptEnabled: js, reducedMotion: "reduce",
    viewport: { width, height: width < 500 ? 844 : 900 },
    hasTouch: width < 500, isMobile: width < 500,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", e => erros.push(String(e)));
  p.on("console", m => { if (m.type() === "error") erros.push(m.text()); });
  p.on("requestfailed", req => erros.push(req.url()));
  const botao = nome => p.getByRole("button", { name: nome, exact: true }).click();
  const valor = id => p.locator("#" + id).innerText();
  const verificarLargura = async () => {
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Página com rolagem lateral");
  };
  async function conferirPainel(id) {
    await p.locator("#" + id).waitFor();
    assert.deepEqual(await p.locator(visiveis).evaluateAll(els => els.map(el => el.id)), [id]);
    assert.equal(await p.isVisible(".sidebar"), id === "top");
    if (js) {
      const aba = id === "laboratorio-medida" ? "laboratorio-monte-carlo" : id;
      await p.locator(`.areas a[href="#${aba}"][aria-current]`).waitFor();
      assert.equal(await p.locator(".areas a[aria-current]").count(), 1);
    }
    await verificarLargura();
  }
  async function abrirAba(id) {
    await p.click(`.areas a[href="#${id}"]`);
    await conferirPainel(id);
  }
  console.log(new URL(url).protocol, width, js ? "interativo" : "sem JS");
  await p.goto(url);
  await conferirPainel("top");
  assert.equal(await p.locator(".navlink").count(), 9);
  assert.equal(await p.locator("#top .chapter:visible").count(), 9);
  assert(await p.locator("#top math annotation").count() >= 51);
  assert(await p.locator(".hero-art").evaluate(img => img.naturalWidth > 0));
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await conferirPainel("top");
  assert(await p.locator("#ref-8").evaluate(el => {
    const { top, bottom } = el.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  }),
    "O fim da rolagem do Caderno deve mostrar as referências");
  await p.click('.navlink[href="#intencao"]');
  assert.equal(new URL(p.url()).hash, "#intencao");
  assert(await p.locator("#intencao .katex-display").first().isVisible());
  await abrirAba("atlas");
  await p.click('.mapa a[href="#mudanca-de-medida"]');
  await conferirPainel("top");
  assert.equal(new URL(p.url()).hash, "#mudanca-de-medida");
  await p.click('#mudanca-de-medida a[href="#laboratorio-medida"]');
  await conferirPainel("laboratorio-medida");
  assert.equal(await valor("qMetric"), "19,8%");
  await abrirAba("laboratorio-monte-carlo");
  assert.equal(await valor("exactMetric"), "11,174%");
  assert.equal(await valor("inclinedMetric"), "21,873%");
  assert.equal(await valor("mcMetric"), "10,78%");
  if (!js) {
    assert.equal(await p.locator("button:visible").count(), 0);
    assert(await p.isVisible("#seedOut"));
    await abrirAba("experimentos");
    assert.equal(await p.locator(".execucao a.primary:visible").count(), 0);
    await abrirAba("diario");
    await abrirAba("top");
    await p.close();
    return;
  }

  await p.click("#theme");
  assert(await p.locator("html.light").count());
  await p.click("#theme");
  await p.click('.modelos a[href="#laboratorio-medida"]:visible');
  await conferirPainel("laboratorio-medida");
  await p.click("#resetTilt");
  assert.equal(await valor("qMetric"), "10,0%");
  await p.locator("#p").fill("20");
  assert.equal(await valor("qMetric"), "20,0%");
  await p.click('.modelos a[href="#laboratorio-monte-carlo"]:visible');
  await conferirPainel("laboratorio-monte-carlo");
  assert.equal(await p.locator(".rede line").count(), 156);
  assert.match(await p.innerText(".balanco"), /539 acertos/);
  await botao("Distribuição final");
  const amostra = () => p.locator("#mcPlot circle").evaluateAll(els => els.map(el => el.textContent));
  const antes = await amostra();
  assert.equal(antes.length, 13);
  await botao("Fixar para comparar");
  await p.locator("#threshold").fill("12");
  assert.equal(await valor("exactMetric"), "0,006895%");
  assert.match(await p.innerText(".balanco"), /^0 acertos/);
  assert(await p.isVisible(".aviso"));
  assert.match(await p.innerText(".comparacao"), /539\s+0/);
  await p.locator("#tilt").fill("0");
  assert.equal(await valor("exactMetric"), await valor("inclinedMetric"));
  await abrirAba("diario");
  await p.goBack();
  await conferirPainel("laboratorio-monte-carlo");
  await p.goForward();
  await conferirPainel("diario");
  await abrirAba("laboratorio-monte-carlo");
  assert.equal(await p.inputValue("#threshold"), "12");
  assert.equal(await p.inputValue("#tilt"), "0");
  assert.match(await p.innerText(".comparacao"), /539\s+0/);
  assert.deepEqual(await amostra(), antes);
  await botao("Nova amostra");
  assert.notDeepEqual(await amostra(), antes);
  assert.equal(await p.inputValue("#seed"), "2027");
  await p.locator("#steps").fill("6");
  assert.equal(await p.inputValue("#threshold"), "6");
  await p.locator("#rate").fill("0.29");
  await p.locator("#sampleSize").fill("1500");
  await p.locator("#seed").fill("41");
  await p.locator("#tilt").fill("-0.45");
  const parametros = { T: 6, r: 0.29, k: 6, N: 1500, semente: 41, lambda: -0.45 };
  await botao("Para o agente");
  const ficha = await p.inputValue("textarea");
  for (const trecho of ["semente = 41", "manyfold/1.0.0", "Mulberry32", "core/modelo.ts", "tests/modelo.test.ts", "web/src/labs/Trajetorias.svelte", "cd web && npm test", "sem validação|Não há validação"]) {
    assert.match(ficha, new RegExp(trecho));
  }
  await botao("Copiar Markdown");
  await p.getByText("Ficha Markdown copiada.").waitFor();
  assert.equal(await p.evaluate(() => navigator.clipboard.readText()), ficha);
  await botao("Copiar link");
  const link = await p.inputValue(".link");
  assert.deepEqual(lerCenario(link), parametros);
  const [download] = await Promise.all([p.waitForEvent("download"), botao("Exportar JSON")]);
  const json = await readFile(await download.path(), "utf8");
  assert.deepEqual(lerRegistro(json).parametros, parametros);
  await p.goto(link);
  await conferirPainel("laboratorio-monte-carlo");
  await botao("Para o agente");
  assert.equal(await p.inputValue("textarea"), ficha);
  await botao("Explorar");
  await botao("Restaurar cenário");
  const abrir = texto => p.locator('input[type="file"]').setInputFiles({
    name: "ensaio.json", mimeType: "application/json", buffer: Buffer.from(texto),
  });
  await abrir(json);
  await p.getByText(/JSON verificado/).waitFor();
  assert.equal(await p.inputValue("#seed"), "41");
  await botao("Para o agente");
  assert.equal(await p.inputValue("textarea"), ficha);
  await abrir("{}");
  await p.getByText(/Cenário mantido/).waitFor();
  assert.equal(await p.inputValue("textarea"), ficha);
  await verificarLargura();
  await p.emulateMedia({ media: "print" });
  assert.equal(await p.locator(visiveis).count(), paineis.length);
  assert(!await p.isVisible(".topbar") && await p.isVisible(".rede"));
  assert(!await p.isVisible("#threshold"));
  if (width > 500) assert((await p.pdf({ format: "A4" })).length > 50000);
  await p.emulateMedia({ media: "screen" });
  await abrirAba("diario");
  assert.equal(new URL(p.url()).hash, "#diario");
  for (let i = 0; i < 2; i++) {
    await abrirAba("experimentos");
    await p.locator(".execucao a.primary").nth(1).click();
    await p.waitForURL(/k=12.*#laboratorio-monte-carlo/);
    await conferirPainel("laboratorio-monte-carlo");
    assert.deepEqual(lerCenario(p.url()), { ...PADRAO, k: 12 });
    assert.equal(await p.inputValue("#threshold"), "12");
    await botao("Restaurar cenário");
  }
  await botao("Evento raro");
  assert.equal(await valor("exactMetric"), "0,006895%");
  await botao("Fixar para comparar");
  await abrirAba("experimentos");
  await p.locator(".execucao a.primary").first().click();
  await conferirPainel("laboratorio-monte-carlo");
  assert.equal(await valor("exactMetric"), "11,174%");
  assert.match(await p.innerText(".comparacao"), /0\s+539/);
  await p.locator("#steps").fill("30");
  await p.locator("#rate").fill("0.05");
  await p.locator("#threshold").fill("30");
  assert.match(await valor("exactMetric"), /e-38/);
  assert.match(await valor("errMetric"), /e-38/);
  await p.locator("#sampleSize").fill("20000");
  await p.locator("#seed").fill("4294967295");
  await botao("Nova amostra");
  assert.equal(await p.inputValue("#seed"), "0");
  await verificarLargura();
  if (url.startsWith("file:")) {
    await p.goto(new URL("../index.html#laboratorio-medida", url).href);
    await p.waitForURL(url + "#laboratorio-medida");
    await conferirPainel("laboratorio-medida");
    assert.equal(await valor("qMetric"), "19,8%");
  }
  await p.close();
}
try {
  for (const url of enderecos) {
    for (const width of [1440, 390]) {
      await conferir(url, width, false);
      await conferir(url, width, true);
    }
  }
  assert.deepEqual(erros, []);
  console.log("Leitura, navegação, impressão, controles, ficha, URL e JSON conferidos.");
} finally {
  if (erros.length) console.error(erros);
  await navegador.close();
}
