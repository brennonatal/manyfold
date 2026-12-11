// file:// bloqueia imports de módulos entre arquivos. Empacote a entrada já
// compilada do Astro como script clássico e use caminhos relativos nos dois meios.
import { readFileSync, writeFileSync } from "node:fs";
import { rolldown } from "rolldown";
import { load } from "cheerio";

const pagina = "dist/index.html";
const html = readFileSync(pagina, "utf8");
const $ = load(html);
const script = $('script[type="module"][src]');
if (script.length !== 1) throw Error("O caderno deve ter uma entrada de navegador");
const pacote = await rolldown({ input: "dist" + script.attr("src") });
await pacote.write({ format: "iife", file: "dist/caderno.js", minify: true });
await pacote.close();

for (const link of $('link[rel="stylesheet"]')) {
  const caminho = "dist" + $(link).attr("href");
  const css = readFileSync(caminho, "utf8");
  writeFileSync(caminho, css.replaceAll("url(/_astro/", "url(./"));
}
writeFileSync(pagina, html
  .replace($.html(script), '<script defer src="./caderno.js"></script>')
  .replaceAll('href="/_astro/', 'href="./_astro/'));
