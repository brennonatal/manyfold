export {};

const busca = document.querySelector<HTMLDialogElement>("#busca")!;
const campo = busca.querySelector("input")!;
const resultados = busca.querySelector<HTMLElement>(".resultados")!;
const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const entradas: { id: string; titulo: string; tipo: string; texto: string }[] = [];

function indexar() {
  function incluir(id: string, titulo: string, tipo: string, extra = "") {
    entradas.push({ id, titulo, tipo, texto: normalizar([titulo, tipo, extra].join(" ")) });
  }
  for (const aba of document.querySelectorAll<HTMLAnchorElement>(".areas a, #laboratorio-medida .modelos a")) {
    incluir(aba.hash.slice(1), aba.textContent!, aba.closest(".areas") ? "Área" : "Laboratório");
  }
  incluir("contribuicoes", "Contribuições", "Linha do tempo", "agentes revisão autoria " + document.querySelector("#contribuicoes")!.textContent);
  incluir("versoes", "Comparar versões", "Linha do tempo", "diferenças mudanças histórico");
  incluir("alternativas", "Comparar hipóteses", "Conhecimento", "intenção externa H₀ H₁ H₂ efeito residual comportamento");
  for (const item of document.querySelectorAll<HTMLElement>("[data-nota-titulo]")) {
    const corpo = item.cloneNode(true) as HTMLElement;
    corpo.querySelectorAll(".contexto-links, .katex-html, .ref, .abrir-modelo").forEach(no => no.remove());
    incluir(item.id, item.dataset.notaTitulo!, item.dataset.notaTipo!, corpo.textContent!);
  }
  for (const item of document.querySelectorAll<HTMLElement>(".ref")) {
    incluir(item.id, item.textContent!.trim().split("https://")[0].trim(), "Fonte", item.textContent!);
  }
  for (const item of document.querySelectorAll<HTMLElement>(".execucao")) {
    incluir(item.id, item.querySelector("h3")!.textContent! + " · " + item.querySelector("p")!.textContent!, "Execução", item.textContent!);
  }
  for (const marco of document.querySelectorAll<HTMLAnchorElement>("#diario .marco")) {
    incluir(marco.hash.slice(1), marco.querySelector("strong")!.textContent!, "Marco", marco.textContent!);
  }
  for (const pergunta of document.querySelectorAll<HTMLAnchorElement>(".perguntas a")) {
    incluir(pergunta.hash.slice(1), pergunta.textContent!, "Questão");
  }
}

function exibir() {
  const q = normalizar(campo.value.trim());
  const termos = q.split(/\s+/);
  const itens = q ? entradas.filter(item => termos.every(t => item.texto.includes(t)))
    .sort((a,b) => Number(normalizar(b.titulo).includes(q)) - Number(normalizar(a.titulo).includes(q)))
    : entradas.filter(item => item.tipo === "Área");
  busca.querySelector("p")!.textContent = !q ? "Ir para" : !itens.length ? "Nenhum resultado. Tente outro termo."
    : itens.length === 1 ? "1 resultado" : itens.length + " resultados";
  resultados.replaceChildren();
  for (const { titulo, id, tipo } of itens) {
    const link = document.createElement("a");
    link.href = "#" + id;
    const rotulo = document.createElement("small");
    rotulo.textContent = tipo;
    link.append(rotulo, titulo);
    link.addEventListener("click", () => busca.close());
    resultados.append(link);
  }
  resultados.scrollTop = 0;
}

function abrir() {
  if (!entradas.length) indexar();
  campo.value = "";
  exibir();
  busca.showModal();
  campo.focus();
}
document.getElementById("buscar")!.addEventListener("click", abrir);
campo.addEventListener("input", exibir);
document.addEventListener("keydown", evento => {
  if ((evento.metaKey || evento.ctrlKey) && evento.key.toLowerCase() === "k" && !document.querySelector("#codigo[open]")) {
    evento.preventDefault();
    abrir();
  }
});
busca.addEventListener("keydown", evento => {
  if (evento.key === "Escape") {
    evento.preventDefault();
    busca.close();
    return;
  }
  const links = Array.from(resultados.querySelectorAll("a"));
  if (evento.key === "Enter" && evento.target === campo) links[0]?.click();
  if (evento.key !== "ArrowDown" && evento.key !== "ArrowUp") return;
  evento.preventDefault();
  const pos = links.indexOf(document.activeElement as HTMLAnchorElement);
  const novo = pos + (evento.key === "ArrowDown" ? 1 : -1);
  (links[novo] ?? campo).focus();
});
