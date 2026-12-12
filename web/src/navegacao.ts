const tema = document.querySelector<HTMLButtonElement>("#theme")!;
const progresso = document.querySelector<HTMLElement>("#progress")!;
const capitulos = document.querySelectorAll("#top .chapter");
const links = document.querySelectorAll<HTMLAnchorElement>(".navlink");
const abas = document.querySelectorAll<HTMLAnchorElement>(".areas a");
const sumario = document.querySelector<HTMLElement>(".sidebar nav")!;

function aplicarTema(claro: boolean) {
  document.documentElement.classList.toggle("light", claro);
  tema.textContent = claro ? "Tema escuro" : "Tema claro";
}
try { aplicarTema(localStorage.getItem("tema") === "claro"); } catch { /* Disco sem armazenamento */ }
tema.addEventListener("click", () => {
  const claro = !document.documentElement.classList.contains("light");
  aplicarTema(claro);
  try { localStorage.setItem("tema", claro ? "claro" : "escuro"); } catch { /* Tema só nesta página */ }
});
document.getElementById("print")!.addEventListener("click", () => window.print());

// As âncoras internas herdam a área que contém o texto ou o modelo.
function atualizarArea() {
  const area = document.querySelector<HTMLElement>(":target")?.closest<HTMLElement>("[data-area]")?.dataset.area ?? "top";
  for (const aba of abas) {
    if (aba.hash === "#" + area) aba.setAttribute("aria-current", "page");
    else aba.removeAttribute("aria-current");
  }
  progresso.hidden = area !== "top";
  atualizarLeitura();
}

function atualizarLeitura() {
  if (progresso.hidden) return;
  const altura = document.documentElement.scrollHeight - innerHeight;
  const fracao = altura > 0 ? scrollY / altura : 0;
  progresso.style.width = Math.min(100, Math.max(0, fracao * 100)) + "%";
  let atual = capitulos[0];
  for (const capitulo of capitulos) {
    if (capitulo.getBoundingClientRect().top > 155 && fracao < 0.9999) break;
    atual = capitulo;
  }
  for (const link of links) {
    const ativo = link.hash === "#" + atual.id;
    if (ativo === link.classList.contains("active")) continue;
    link.classList.toggle("active", ativo);
    if (ativo) {
      link.setAttribute("aria-current", "location");
      if (sumario.scrollWidth > sumario.clientWidth) {
        sumario.scrollLeft = link.offsetLeft - 18;
      }
    } else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", atualizarLeitura, { passive: true });
window.addEventListener("resize", atualizarLeitura);
window.addEventListener("hashchange", atualizarArea);
window.addEventListener("load", atualizarArea);
atualizarArea();

const atlas = document.querySelector<HTMLElement>(".atlas")!;
const pontos = atlas.querySelectorAll<HTMLAnchorElement>("a");
const legenda = atlas.querySelector<HTMLElement>(".foco-atlas")!;
function destacar(hash: string) {
  const vizinhos = new Set<string>();
  for (const linha of atlas.querySelectorAll<SVGLineElement>("line")) {
    const ids = linha.dataset.par!.split(" ");
    const ligada = ids.includes(hash.slice(1));
    linha.classList.toggle("acesa", ligada);
    if (ligada) ids.forEach(id => vizinhos.add(id));
  }
  for (const ponto of pontos) {
    const alvo = ponto.getAttribute("href")!;
    ponto.classList.toggle("escolhido", hash === alvo);
    ponto.classList.toggle("vizinho", vizinhos.has(alvo.slice(1)));
    if (alvo === hash && ponto.title) legenda.textContent = ponto.title;
  }
}
for (const ponto of pontos) {
  const escolher = () => destacar(ponto.getAttribute("href")!);
  ponto.addEventListener("mouseenter", escolher);
  ponto.addEventListener("focus", escolher);
}
destacar("#mudanca-de-medida");

for (const fonte of document.querySelectorAll<HTMLAnchorElement>('.ref a[href^="https://"]')) {
  fonte.target = "_blank";
  fonte.rel = "noopener noreferrer";
}
