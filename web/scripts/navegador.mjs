// Exercita o mesmo build publicado pela prévia local e aberto diretamente do disco.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { lerRegistro, lerCenario, PADRAO } from "../../core/registro.ts";

const enderecos = [process.env.PREVIA ?? "http://127.0.0.1:4321/", new URL("../dist/index.html", import.meta.url).href];
const navegador = await chromium.launch();
const erros = [];
const impressos = ["top", "atlas", "laboratorio-monte-carlo", "laboratorio-medida", "experimentos", "diario"];
const paineis = ["inicio", "biblioteca", ...impressos];
const visiveis = paineis.map(id => `#${id}:visible`).join(", ");

async function conferirSeries(p, js) {
  assert(await p.isVisible('#series-execucoes[data-escala="log"]'));
  // O ensaio de referência pode mudar de posição quando outras séries são adicionadas.
  const series = p.locator(".serie-execucoes");
  const indice = await series.evaluateAll(itens => itens.findIndex(item =>
    item.querySelector('[data-registro="execucao-setor-8"]') && item.querySelector('[data-registro="execucao-setor-12"]')));
  assert(indice >= 0, "Os dois setores de referência devem ser comparáveis");
  if (js && indice !== 0) await p.selectOption("#grupo-execucoes", String(indice));
  const serie = series.nth(indice);
  const pontos = serie.locator(".ponto-serie:visible");
  const total = await serie.locator(".ponto-serie").count();
  assert.equal(await pontos.count(), total);
  const aviso = serie.locator('[data-registro="execucao-setor-12"] .sem-acertos');
  assert(await aviso.isVisible());
  assert.deepEqual(await aviso.locator("strong").allTextContents(), ["0,345", "70,838%"]);
  if (!js) return;
  const filtro = serie.locator(".filtro-execucoes");
  await filtro.selectOption("execucao-setor-12");
  assert.equal(await pontos.count(), 1);
  assert.equal(await pontos.getAttribute("data-registro"), "execucao-setor-12");
  assert(await p.isVisible('.quadro-execucoes a[href="#execucao-setor-8"]'));
  assert(await p.isVisible("#execucao-setor-8.execucao"));
  await p.selectOption("#escala-execucoes", "linear");
  assert.equal(await p.getAttribute("#series-execucoes", "data-escala"), "linear");
  assert(await serie.locator(".marcas-lineares span").first().isVisible());
  assert.equal(await pontos.count(), 1);
  await p.selectOption("#escala-execucoes", "log");
  assert(await serie.locator(".marcas-log span").first().isVisible());
  await filtro.selectOption("");
  assert.equal(await pontos.count(), total);
}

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
  await conferirPainel("inicio");
  assert.match(await valor("titulo-pesquisa"), /Espaço das variantes/);
  assert.equal(await p.locator(".totais a").count(), 4);
  const destaque = await p.getAttribute(".destaque .linha-titulo a", "href");
  const exemplo = lerRegistro(await p.textContent(destaque + " pre"));
  assert.equal(await p.locator(".mini-grafico .barra").count(), exemplo.parametros.T + 1);
  assert((await p.innerText(".balanco-inicio")).startsWith(String(exemplo.resultados.acertos)));
  assert(!(await p.isVisible("#novidades")));
  if (js) {
    // O navegador só avisa quando já existe uma edição anterior para comparar.
    await p.evaluate(() => {
      const chave = "manyfold:visita:v1:" + location.pathname;
      const edicao = JSON.parse(localStorage.getItem(chave));
      edicao.find(n => n.id === "monte-carlo").hash = "antiga";
      edicao.pop();
      edicao.push({ id: "removido", titulo: "Item removido", hash: "anterior" });
      localStorage.setItem(chave, JSON.stringify(edicao));
    });
    await p.reload();
    await p.click("#novidades summary");
    const mudancas = await valor("novidades");
    assert.match(mudancas, /Atualizado · Monte Carlo/);
    assert.match(mudancas, /Novo · Execução/);
    assert.match(mudancas, /Removido · Item removido/);
    await p.reload();
    assert(!(await p.isVisible("#novidades")));
    if (width > 840) {
      await p.click("#recolher");
      assert.equal(await p.getAttribute("#recolher", "aria-expanded"), "false");
      await p.click("#recolher");
    }
    await p.click('.totais a[data-tipo="modelo"]');
    await conferirPainel("atlas");
    assert.equal(await p.inputValue("#atlas-tipo"), "modelo");
    await p.selectOption("#atlas-tipo", "hipotese");
    assert.equal(await p.innerText("#atlas-foco .selecionado h3"), "Intenção externa");
    await p.click('[data-vizinho="mudanca-de-medida"]');
    assert.equal(await p.inputValue("#atlas-tipo"), "");
    await p.keyboard.press("Control+k");
    await p.fill("#termo", "intencao externa");
    await p.press("#termo", "Enter");
    await conferirPainel("top");
    assert.equal(new URL(p.url()).hash, "#intencao-externa");
    await p.click("#buscar");
    await p.fill("#termo", "zzzzz");
    assert.match(await p.innerText("#busca"), /Nenhum resultado/);
    await p.keyboard.press("Escape");
  }
  await abrirAba("biblioteca");
  assert.equal(await p.locator("#biblioteca .fonte").count(), await p.locator(".ref").count());
  assert.equal(await p.locator("#biblioteca .original-fonte").count(), await p.locator(".ref a").count());
  if (js) {
    await p.fill("#busca-fontes", "bosch");
    await p.selectOption("#tipo-fonte", "Artigo");
    assert.equal(await p.locator("#biblioteca .fonte:visible").count(), 1);
    await p.click('.fonte:visible a[href="#evidencias"]');
    await conferirPainel("top");
    assert.equal(new URL(p.url()).hash, "#evidencias");
  }
  await abrirAba("diario");
  assert(await p.locator("#diario .marco").count() >= 3);
  if (await p.locator(".entrega").count()) {
    await p.locator(".entrega summary").first().click();
    assert.match(await p.locator(".entrega[open] .credito").innerText(), /Autoria[\s\S]*Origem[\s\S]*Revisão/);
    await verificarLargura();
    if (js) {
      const filtro = p.locator("#filtro-agente");
      await filtro.selectOption("1");
      assert(await p.locator(".entrega:visible").count() >= 1);
      assert.equal(await p.locator('.entrega:visible:not([data-filtro="1"])').count(), 0);
      await filtro.selectOption("0");
      const link = p.locator(".entrega:visible a[data-entrega]").first();
      if (await link.count()) {
        const item = link.locator("xpath=ancestor::details");
        if (!await link.isVisible()) await item.locator("summary").click();
        const id = await link.getAttribute("data-versao");
        await link.click();
        await conferirPainel("diario");
        assert.equal(new URL(p.url()).hash, "#versoes");
        assert.equal(await p.inputValue("#nota-versao"), id);
        assert.match(await valor("diferencas"), /Texto da nota[\s\S]*Contexto e relações/);
      }
    }
  }
  await abrirAba("inicio");
  await p.click('.resumo-entregas a[href="#contribuicoes"]');
  await conferirPainel("diario");
  await abrirAba("inicio");
  await p.click(".abertura .primary");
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
  await p.click('.navlink[href="#conceitos"]');
  assert.equal(await p.locator(".canais article:visible").count(), 3);
  await p.click("#intencao-externa .contexto > summary");
  const passos = p.locator("#intencao-externa .esquema details");
  assert.equal(await passos.count(), 3);
  for (const passo of await passos.all()) {
    await passo.locator("summary").click();
    assert(await passo.locator("p").isVisible());
    await verificarLargura();
  }
  if (js) {
    await p.click('[data-hipotese="H₁"]');
    assert.equal(await p.locator(".canais article:visible").count(), 1);
    assert(await p.isVisible('[data-canal="H₁"]'));
    await p.click('[data-hipotese=""]');
    assert.equal(await p.locator(".canais article:visible").count(), 3);
    await p.click('#intencao-externa a[data-versao]');
    await conferirPainel("diario");
    assert.equal(await p.inputValue("#nota-versao"), "intencao-externa");
    await p.selectOption("#nota-versao", "mudanca-de-medida");
    const opcoes = await p.locator("#versao-antes option").count();
    if (opcoes > 0) {
      assert.match(await valor("diferencas"), /Texto da nota/);
      assert.equal(await p.locator("#diferencas script").count(), 0);
      if (opcoes > 1) {
        await p.selectOption("#versao-depois", "1");
        assert.equal(await p.inputValue("#versao-antes"), "2");
        await p.selectOption("#versao-antes", "1");
        assert.equal(await p.inputValue("#versao-depois"), "0");
      }
    } else assert.match(await valor("diferencas"), /não há duas versões/);
    await p.click("#ler-versao");
    await conferirPainel("top");
    assert.equal(new URL(p.url()).hash, "#mudanca-de-medida");
  }
  await abrirAba("atlas");
  await p.click('.mapa a[href="#mudanca-de-medida"]');
  await conferirPainel("top");
  assert.equal(new URL(p.url()).hash, "#mudanca-de-medida");
  await p.click("#mudanca-de-medida summary");
  assert.match(await p.innerText("#mudanca-de-medida .contexto"), /knowledge\/modelos\/mudanca-de-medida.md/);
  if (js) {
    await p.click('#mudanca-de-medida [data-codigo="core/modelo.ts"]');
    assert.match(await p.innerText("#codigo pre:visible"), /function medidaInclinada/);
    await p.keyboard.press("Escape");
    await p.click("#mudanca-de-medida [data-atlas]");
    await conferirPainel("atlas");
    assert.equal(await p.innerText("#atlas-foco .selecionado h3"), "Mudança de medida");
    await p.click('[data-motivo="intencao-externa"]');
    const motivos = p.locator("#atlas-motivos");
    assert(await motivos.isVisible());
    const justificativas = await motivos.locator("p").allTextContents();
    assert.equal(justificativas.length, 2);
    assert(justificativas.every(texto => texto.trim()));
    assert.deepEqual(await motivos.locator("a").evaluateAll(links => links.map(a => a.hash).sort()),
      ["#intencao-externa", "#mudanca-de-medida"]);
    await p.keyboard.press("Escape");
    await motivos.waitFor({ state: "hidden" });
    await p.selectOption("#atlas-relacao", "deriva");
    assert.match(await p.innerText('[data-vizinho="medida-de-referencia"] .atlas-verbo'), /deriva de/);
    assert(!(await p.isVisible('[data-vizinho="intencao-externa"]')));
    await p.selectOption("#atlas-relacao", "");
    assert(await p.isVisible('[data-vizinho="intencao-externa"]'));
    await p.click('.mapa a[href="#mudanca-de-medida"]');
  }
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
    await conferirSeries(p, js);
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
  assert(await p.locator(".trajetorias .resultados").evaluate(el => el.clientHeight >= el.scrollHeight - 1));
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
  await botao("Ampliar setor");
  assert.equal((await amostra()).length, 1);
  const inclinada = await p.getAttribute("#mcPlot .massa-inclinada", "d");
  await p.locator("#tilt").fill("0");
  assert.equal(await valor("exactMetric"), await valor("inclinedMetric"));
  assert.notEqual(await p.getAttribute("#mcPlot .massa-inclinada", "d"), inclinada);
  await botao("Mostrar todos");
  await botao("Sensibilidade");
  const cursor = p.locator(".sensibilidade [role=slider]");
  assert(await p.isVisible('#sensitivityPlot[data-eixo="k"][data-valor="12"]'));
  await cursor.press("ArrowLeft");
  assert.equal(await p.inputValue("#threshold"), "11");
  await cursor.press("End");
  await botao("Inclinação λ");
  await cursor.press("ArrowRight");
  assert(await p.isVisible('#sensitivityPlot[data-eixo="lambda"][data-valor="0.05"]'));
  assert.equal(await p.inputValue("#tilt"), "0.05");
  assert.equal(await valor("exactMetric"), "0,006895%");
  assert.notEqual(await valor("inclinedMetric"), await valor("exactMetric"));
  await p.click(".sensibilidade summary");
  assert.match(await p.innerText('.sensibilidade tr[aria-current="true"]'), /0,05\s+0,006895%/);
  await cursor.press("ArrowLeft");
  await botao("Distribuição final");
  assert.deepEqual(await amostra(), antes);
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
  assert.deepEqual(await p.locator(visiveis).evaluateAll(els => els.map(el => el.id).sort()), [...impressos].sort());
  assert(!await p.isVisible(".topbar") && await p.isVisible(".rede"));
  assert(!await p.isVisible("#threshold"));
  if (width > 500) assert((await p.pdf({ format: "A4" })).length > 50000);
  await p.emulateMedia({ media: "screen" });
  await abrirAba("diario");
  assert.equal(new URL(p.url()).hash, "#diario");
  for (let i = 0; i < 2; i++) {
    await abrirAba("experimentos");
    if (i === 0) await conferirSeries(p, js);
    await p.locator("#execucao-setor-12 a.primary").click();
    await p.waitForURL(/k=12.*#laboratorio-monte-carlo/);
    await conferirPainel("laboratorio-monte-carlo");
    assert.deepEqual(lerCenario(p.url()), { ...PADRAO, k: 12 });
    assert.equal(await p.inputValue("#threshold"), "12");
    await botao("Restaurar cenário");
  }
  await botao("Evento raro");
  assert.equal(await valor("exactMetric"), "0,006895%");
  await botao("Fixar para comparar");
  const fixos = p.locator(".comparacao thead th[data-fixo]");
  assert(await p.getByRole("button", { name: "Adicionar cenário" }).isDisabled());
  await p.locator("#threshold").fill("9");
  await botao("Adicionar cenário");
  assert.equal(await fixos.count(), 2);
  await abrirAba("experimentos");
  await p.locator("#execucao-setor-8 a.primary").click();
  await conferirPainel("laboratorio-monte-carlo");
  assert.equal(await valor("exactMetric"), "11,174%");
  assert.equal(await fixos.count(), 2);
  await botao("Remover cenário 2");
  assert.equal(await fixos.count(), 1);
  assert.match(await p.innerText(".comparacao"), /0\s+539/);
  await botao("Aplicar cenário 1");
  assert.equal(await p.inputValue("#threshold"), "12");
  await botao("Encerrar comparação");
  assert.equal(await fixos.count(), 0);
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
