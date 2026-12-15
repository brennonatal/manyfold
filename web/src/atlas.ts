export {};

const atlas = document.querySelector<HTMLElement>("#atlas")!;
const busca = atlas.querySelector<HTMLInputElement>("#atlas-busca")!;
const tipo = atlas.querySelector<HTMLSelectElement>("#atlas-tipo")!;
const indice = atlas.querySelector<HTMLElement>(".atlas-opcoes")!;
const entrada = atlas.querySelector<HTMLElement>(".atlas-entrada")!;
const saida = atlas.querySelector<HTMLElement>(".atlas-saida")!;
const filtro = atlas.querySelector<HTMLSelectElement>("#atlas-relacao")!;
const molde = atlas.querySelector<HTMLTemplateElement>("#atlas-no")!;
const motivos = atlas.querySelector<HTMLDialogElement>("#atlas-motivos")!;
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
    relacoes: Array.from(artigo.querySelectorAll<HTMLElement>("[data-alvo]"), item => ({
      alvo: item.dataset.alvo!, tipo: item.dataset.relacao!,
      direta: item.querySelector("em")!.textContent!, inversa: item.dataset.inversa!,
      motivo: item.querySelector("span")!.textContent!,
    })),
  };
});
type Nota = typeof notas[number];
type Ligacao = Nota["relacoes"][number] & { ida: boolean };
type Vizinho = { nota: Nota; ligacoes: Ligacao[] };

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

function justificar(centro: Nota, { nota, ligacoes }: Vizinho) {
  const lista = motivos.querySelector(".atlas-justificativas")!;
  lista.replaceChildren();
  for (const { ida, direta, motivo } of ligacoes) {
    // A justificativa é apresentada na direção da nota que declarou a relação.
    const [origem, destino] = ida ? [centro, nota] : [nota, centro];
    const item = document.createElement("div");
    const rotulo = document.createElement("em");
    rotulo.textContent = direta;
    const texto = document.createElement("p");
    texto.textContent = motivo;
    const link = document.createElement("a");
    link.href = "#" + origem.id;
    link.textContent = "Abrir nota de origem →";
    link.addEventListener("click", () => motivos.close());
    item.append(origem.titulo.textContent!, " ", rotulo, " ", destino.titulo.textContent!, texto, link);
    lista.append(item);
  }
  motivos.showModal();
}

// Cada grupo usa linhas de mesma altura. As curvas chegam ao meio de cada linha.
function desenhar(ramo: HTMLElement, vizinhas: Vizinho[], centro: Nota) {
  ramo.replaceChildren();
  if (!vizinhas.length) return;
  const fios = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fios.setAttribute("viewBox", "0 0 100 100");
  fios.setAttribute("preserveAspectRatio", "none");
  fios.setAttribute("aria-hidden", "true");
  ramo.append(fios);
  for (const [i, vizinho] of vizinhas.entries()) {
    const { nota, ligacoes } = vizinho;
    const reciproca = ligacoes.some(l => l.ida) && ligacoes.some(l => !l.ida);
    const y = 100 * (i + 0.5) / vizinhas.length;
    const curva = document.createElementNS(fios.namespaceURI, "path");
    curva.setAttribute("d", `M0 50 C50 50 50 ${y} 100 ${y}`);
    if (reciproca) curva.classList.add("reciproca");
    fios.append(curva);

    const no = molde.content.firstElementChild!.cloneNode(true) as HTMLElement;
    no.dataset.tipo = nota.artigo.dataset.tipo;
    const botao = no.querySelector("button")!;
    const verbos = [...new Set(ligacoes.map(l => l.ida ? l.direta : l.inversa))].join(" · ");
    botao.dataset.vizinho = nota.id;
    botao.setAttribute("aria-label", `${centro.titulo.textContent} ${verbos} ${nota.titulo.textContent}`);
    botao.querySelector(".atlas-classe")!.textContent = nota.classe;
    botao.querySelector(".atlas-verbo")!.textContent = verbos;
    botao.querySelector("strong")!.textContent = nota.titulo.textContent;
    const seta = botao.querySelector("b")!;
    seta.textContent = reciproca ? "↔" : "→";
    if (reciproca) seta.classList.add("reciproca");
    botao.addEventListener("click", () => focar(nota, true));
    const motivo = no.querySelector<HTMLButtonElement>("[data-motivo]")!;
    motivo.dataset.motivo = nota.id;
    motivo.title = "Ver motivo da relação com " + nota.titulo.textContent;
    motivo.setAttribute("aria-label", motivo.title);
    motivo.addEventListener("click", () => justificar(centro, vizinho));
    ramo.append(no);
  }
}

function mostrarSelecao() {
  const botao = indice.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')!;
  if (botao.hidden) return;
  if (botao.offsetTop < indice.scrollTop || botao.offsetTop + botao.offsetHeight > indice.scrollTop + indice.clientHeight) {
    indice.scrollTop = botao.offsetTop - (indice.clientHeight - botao.offsetHeight) / 2;
  }
}

function atualizarMapa(centro: Nota, vizinhos: Vizinho[]) {
  const entradas: Vizinho[] = [], saidas: Vizinho[] = [], duplas: Vizinho[] = [];
  for (const { nota, ligacoes } of vizinhos) {
    const ativas = ligacoes.filter(l => !filtro.value || l.tipo === filtro.value);
    if (!ativas.length) continue;
    const vem = ativas.some(l => !l.ida);
    const vai = ativas.some(l => l.ida);
    const grupo = vem && vai ? duplas : vem ? entradas : saidas;
    grupo.push({nota, ligacoes: ativas});
  }
  // Cada vizinho aparece uma vez, inclusive quando as duas notas se referem uma à outra.
  for (const item of duplas) (entradas.length <= saidas.length ? entradas : saidas).push(item);
  desenhar(entrada, entradas, centro);
  desenhar(saida, saidas, centro);
  const total = entradas.length + saidas.length;
  atlas.querySelector("#atlas-contagem")!.textContent = total === 1 ? "1 conexão" : total + " conexões";
}

function focar(centro: Nota, moverFoco = false) {
  const vizinhos: Vizinho[] = [];
  const opcoes = new Map<string, Set<string>>();
  for (const nota of notas) {
    nota.botao.setAttribute("aria-pressed", String(nota === centro));
    nota.artigo.classList.toggle("selecionado", nota === centro);
    if (nota === centro) continue;
    const ligacoes = [
      ...centro.relacoes.filter(l => l.alvo === nota.id).map(l => ({ ...l, ida: true })),
      ...nota.relacoes.filter(l => l.alvo === centro.id).map(l => ({ ...l, ida: false })),
    ];
    if (!ligacoes.length) continue;
    vizinhos.push({ nota, ligacoes });
    for (const l of ligacoes) {
      if (!opcoes.has(l.tipo)) opcoes.set(l.tipo, new Set());
      opcoes.get(l.tipo)!.add(l.ida ? l.direta : l.inversa);
    }
  }
  filtro.replaceChildren(new Option("Todas as relações", ""));
  for (const [tipo, verbos] of opcoes) filtro.add(new Option([...verbos].join(" / "), tipo));
  filtro.disabled = !opcoes.size;
  filtro.onchange = () => atualizarMapa(centro, vizinhos);
  atualizarMapa(centro, vizinhos);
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
  if (motivos.open) motivos.close();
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
