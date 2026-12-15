import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { load } from "cheerio";
import { medidaInclinada } from "../../core/modelo.ts";
import { lerCenario, lerRegistro } from "../../core/registro.ts";

const $ = load(readFileSync("dist/index.html", "utf8"));
for (const documento of ["../README.md", "../AGENTS.md", "../knowledge/INDEX.md", "../knowledge/STATE.md"]) {
  const texto = readFileSync(documento, "utf8");
  for (const [, caminho] of texto.matchAll(/\]\((?!https?:)([^)#]+)/g)) {
    assert(existsSync(join(dirname(documento), caminho)), `Link inválido em ${documento}: ${caminho}`);
  }
}
const ids = new Set();
for (const el of $("[id]")) {
  const id = $(el).attr("id");
  assert(id && !ids.has(id), "ID ausente ou repetido: " + id);
  ids.add(id);
}
const base = "https://manyfold.invalid/";
for (const a of $("a[href]")) {
  const href = $(a).attr("href");
  const url = new URL(href, base);
  if (url.origin === base.slice(0,-1)) {
    assert(href.startsWith("#") || href.startsWith("?"), "Link interno inválido: " + href);
    assert(ids.has(decodeURIComponent(url.hash.slice(1))), "Âncora ausente: " + href);
  } else assert(url.protocol === "https:" && $(a).text().trim(), "Link externo inválido: " + href);
}
for (const no of $('script[src], img, link[rel="stylesheet"]')) {
  const caminho = $(no).attr("src") ?? $(no).attr("href");
  assert(caminho.startsWith("./") && existsSync(join("dist", caminho)), "Recurso ausente: " + caminho);
  if (caminho.endsWith(".css")) {
    const css = readFileSync(join("dist", caminho), "utf8");
    for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      assert(url.startsWith("data:") || (url.startsWith("./") &&
        existsSync(join("dist", dirname(caminho), url))), "Recurso CSS ausente: " + url);
    }
  }
}

assert.equal($(".navlink").length, 9);
assert.equal($(".chapter:not(.anexo)").length, 9);
for (let i = 1; i <= 8; i++) {
  assert.equal($("#ref-" + i).length, 1, "Referência publicada ausente: " + i);
  if (i >= 3) assert.equal($("#ref-" + i + " a").length, 1);
}
assert.equal($("#biblioteca .fonte").length, $(".ref").length);
assert.equal($(".areas a").length, 7);
assert.equal($("#atlas-foco article").length, $("[data-nota-titulo]").length);
assert.equal($(".quadro-execucoes tbody tr").length, $(".execucao").length);
for (const fonte of $("[data-codigo]")) {
  const caminho = $(fonte).attr("data-codigo");
  assert.equal($(`pre[data-arquivo="${caminho}"]`).text(), readFileSync("../" + caminho, "utf8"));
}
assert.equal($(".katex-error, .math-inline, .math-display").length, 0);
// Os créditos e títulos dos commits são texto livre, inclusive com cifrões.
assert(!$(".chapter").clone().find(".katex, #contribuicoes").remove().end().text().includes("$"), "Delimitador TeX não renderizado");
assert($(".chapter:not(.anexo) math").length >= 51);
assert($(".chapter:not(.anexo) .katex-display").length >= 11);
for (const formula of $("math")) {
  assert($(formula).find('annotation[encoding="application/x-tex"]').text().trim(), "Fórmula sem TeX");
}
const n = valor => Number(valor.replace("−", "-").replace(",", ".").replace("%", ""));
const exemplos = $("#mudanca-de-medida tbody tr");
assert.equal(exemplos.length, 4);
for (const linha of exemplos) {
  const celulas = $(linha).find("td");
  const q = medidaInclinada(0.10, n(celulas.eq(0).text()));
  assert.equal(n(celulas.eq(1).text()), Number((q * 100).toFixed(1)));
}
for (const item of $(".execucao")) {
  const registro = lerRegistro($(item).find("pre").text());
  const href = $(item).find("a").attr("href");
  assert.deepEqual(lerCenario(new URL(href, base).href), registro.parametros);
}
console.log(`HTML validado · ${ids.size} IDs · ${$("a").length} links · ${$("math").length} fórmulas · ${$(".execucao").length} execuções`);
