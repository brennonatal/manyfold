export {};
document.documentElement.classList.add("com-js");
const tema = document.querySelector<HTMLButtonElement>("#theme")!;
const progresso = document.querySelector<HTMLElement>("#progress")!;
const capitulos = document.querySelectorAll("#top .chapter");
const links = document.querySelectorAll<HTMLAnchorElement>(".navlink");
const abas = document.querySelectorAll<HTMLAnchorElement>(".areas a");
const sumario = document.querySelector<HTMLElement>(".sidebar nav")!;

function aplicarTema(claro: boolean) {
  document.documentElement.classList.toggle("light", claro);
  tema.querySelector("span")!.textContent = claro ? "Tema escuro" : "Tema claro";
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
  const area = document.querySelector<HTMLElement>(":target")?.closest<HTMLElement>("[data-area]")?.dataset.area ?? "inicio";
  for (const aba of abas) {
    if (aba.hash === "#" + area) aba.setAttribute("aria-current", "page");
    else aba.removeAttribute("aria-current");
  }
  const selecionada = document.querySelector<HTMLElement>(".areas a[aria-current]")!;
  const titulo = selecionada.getAttribute("aria-label")!;
  document.querySelector("#local")!.textContent = titulo;
  document.title = "Manyfold · " + titulo;
  const nav = selecionada.parentElement!;
  if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = selecionada.offsetLeft - 14;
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

for (const fonte of document.querySelectorAll<HTMLAnchorElement>('.ref a[href^="https://"]')) {
  fonte.target = "_blank";
  fonte.rel = "noopener noreferrer";
}

const recolher = document.querySelector<HTMLButtonElement>("#recolher")!;
recolher.addEventListener("click", () => {
  const recolhido = document.documentElement.classList.toggle("recolhido");
  recolher.setAttribute("aria-expanded", String(!recolhido));
  recolher.title = recolhido ? "Expandir navegação" : "Recolher navegação";
  recolher.setAttribute("aria-label", recolher.title);
});

const codigo = document.querySelector<HTMLDialogElement>("#codigo")!;
for (const botao of document.querySelectorAll<HTMLButtonElement>("button[data-codigo]")) {
  botao.addEventListener("click", () => {
    const caminho = botao.dataset.codigo!;
    codigo.querySelector("strong")!.textContent = caminho;
    for (const pre of codigo.querySelectorAll("pre")) {
      pre.hidden = pre.dataset.arquivo !== caminho;
    }
    codigo.showModal();
  });
}

for (const dialogo of document.querySelectorAll("dialog")) {
  dialogo.addEventListener("click", evento => {
    if (evento.target === dialogo) dialogo.close();
  });
}

const hipoteses = document.querySelectorAll<HTMLButtonElement>("[data-hipotese]");
for (const botao of hipoteses) {
  botao.addEventListener("click", () => {
    const foco = botao.dataset.hipotese;
    for (const opcao of hipoteses) opcao.setAttribute("aria-pressed", String(opcao === botao));
    for (const canal of document.querySelectorAll<HTMLElement>("[data-canal]")) {
      canal.hidden = !!foco && canal.dataset.canal !== foco;
    }
  });
}
