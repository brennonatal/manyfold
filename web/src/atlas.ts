export {};

const atlas = document.querySelector<HTMLElement>("#atlas")!;
const busca = atlas.querySelector<HTMLInputElement>("#atlas-busca")!;
const tipo = atlas.querySelector<HTMLSelectElement>("#atlas-tipo")!;
const indice = atlas.querySelector<HTMLElement>(".atlas-opcoes")!;
const entrada = atlas.querySelector<HTMLElement>(".atlas-entrada")!;
const saida = atlas.querySelector<HTMLElement>(".atlas-saida")!;
const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const notas = Array.from(atlas.querySelectorAll<HTMLElement>("[data-assunto]"), artigo => {
  const id = artigo.dataset.assunto!;
  const botao = indice.querySelector<HTMLButtonElement>(`[data-nota="${id}"]`)!;
  const titulo = artigo.querySelector("h3")!;
  return {
    id, artigo, botao, titulo,
    classe: artigo.querySelector(".atlas-classe")!.textContent!,
    pesquisa: normalizar([id, titulo.textContent, artigo.querySelector("p")!.textContent,
      artigo.querySelector(".atlas-status")!.textContent].join(" ")),
    relacoes: new Set(artigo.dataset.relacoes!.split(" ")),
  };
});
type Nota = typeof notas[number];

function filtrar() {
  const termos = normalizar(busca.value.trim()).split(/\s+/);
  const visiveis = notas.filter(nota => {
    const corresponde = !tipo.value || nota.artigo.dataset.tipo === tipo.value;
    nota.botao.hidden = !corresponde || !termos.every(termo => nota.pesquisa.includes(termo));
    return !nota.botao.hidden;
  });
  atlas.querySelector("output")!.textContent = visiveis.length === 0 ? "Nenhum assunto encontrado"
    : visiveis.length === 1 ? "1 assunto" : visiveis.length + " assuntos";
  return visiveis;
}

// Cada grupo usa linhas de mesma altura. As curvas chegam ao meio de cada linha.
function desenhar(ramo: HTMLElement, vizinhas: Nota[], centro: Nota) {
  ramo.replaceChildren();
  if (!vizinhas.length) return;
  const fios = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fios.setAttribute("viewBox", "0 0 100 100");
  fios.setAttribute("preserveAspectRatio", "none");
  fios.setAttribute("aria-hidden", "true");
  ramo.append(fios);
  for (const [i, nota] of vizinhas.entries()) {
    const reciproca = centro.relacoes.has(nota.id) && nota.relacoes.has(centro.id);
    const y = 100 * (i + 0.5) / vizinhas.length;
    const curva = document.createElementNS(fios.namespaceURI, "path");
    curva.setAttribute("d", `M0 50 C50 50 50 ${y} 100 ${y}`);
    if (reciproca) curva.classList.add("reciproca");
    fios.append(curva);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.dataset.vizinho = nota.id;
    botao.dataset.tipo = nota.artigo.dataset.tipo;
    const relacao = reciproca ? "Relação recíproca" : ramo === entrada ? "Aponta para o assunto" : "Apontado pelo assunto";
    botao.setAttribute("aria-label", nota.titulo.textContent + " · " + relacao);
    const classe = document.createElement("span");
    classe.textContent = nota.classe;
    classe.className = "atlas-classe";
    const seta = document.createElement("b");
    seta.textContent = reciproca ? "↔" : "→";
    if (reciproca) seta.classList.add("reciproca");
    botao.append(classe, nota.titulo.textContent!, seta);
    botao.addEventListener("click", () => focar(nota, true));
    ramo.append(botao);
  }
}

function mostrarSelecao() {
  const botao = indice.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')!;
  if (botao.hidden) return;
  if (botao.offsetTop < indice.scrollTop || botao.offsetTop + botao.offsetHeight > indice.scrollTop + indice.clientHeight) {
    indice.scrollTop = botao.offsetTop - (indice.clientHeight - botao.offsetHeight) / 2;
  }
}

function focar(centro: Nota, moverFoco = false) {
  const entradas: Nota[] = [], saidas: Nota[] = [], duplas: Nota[] = [];
  for (const nota of notas) {
    nota.botao.setAttribute("aria-pressed", String(nota === centro));
    nota.artigo.classList.toggle("selecionado", nota === centro);
    if (nota === centro) continue;
    const vem = nota.relacoes.has(centro.id);
    const vai = centro.relacoes.has(nota.id);
    if (vem && vai) duplas.push(nota);
    else if (vem) entradas.push(nota);
    else if (vai) saidas.push(nota);
  }
  // Cada vizinho aparece uma vez, inclusive quando as duas notas se referem uma à outra.
  for (const nota of duplas) (entradas.length <= saidas.length ? entradas : saidas).push(nota);
  desenhar(entrada, entradas, centro);
  desenhar(saida, saidas, centro);
  const total = entradas.length + saidas.length;
  atlas.querySelector("#atlas-contagem")!.textContent = total === 1 ? "1 conexão" : total + " conexões";
  if (centro.botao.hidden) {
    tipo.value = busca.value = "";
    filtrar();
  }
  mostrarSelecao();
  if (moverFoco) {
    centro.titulo.focus({ preventScroll: true });
    centro.artigo.scrollIntoView({ block: "nearest" });
  }
}

for (const nota of notas) nota.botao.addEventListener("click", () => focar(nota, true));
busca.addEventListener("input", filtrar);
busca.addEventListener("keydown", evento => {
  if (evento.key === "Enter") {
    const primeira = filtrar()[0];
    if (primeira) focar(primeira, true);
  }
});
tipo.addEventListener("change", () => {
  const itens = filtrar();
  if (itens.length && !itens.some(nota => nota.artigo.classList.contains("selecionado"))) focar(itens[0]);
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#atlas") mostrarSelecao();
});
document.addEventListener("click", evento => {
  if (!(evento.target instanceof Element)) return;
  const link = evento.target.closest<HTMLAnchorElement>('a[href="#atlas"][data-atlas], a[href="#atlas"][data-tipo]');
  if (!link || evento.metaKey || evento.ctrlKey || evento.altKey || evento.shiftKey) return;
  busca.value = "";
  tipo.value = link.dataset.tipo ?? "";
  const itens = filtrar();
  const nota = itens.find(n => n.id === link.dataset.atlas) ?? itens[0];
  if (nota) focar(nota);
});
filtrar();
focar(notas.find(n => n.id === "mudanca-de-medida") ?? notas[0]);
