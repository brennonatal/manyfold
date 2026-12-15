import { diffLines } from "diff";
import type { Versao } from "./historico-git";

const filtro = document.querySelector<HTMLSelectElement>("#filtro-agente");
if (filtro) {
  const mais = document.querySelector<HTMLButtonElement>("#mais-entregas")!;
  const entregas = document.querySelectorAll<HTMLElement>(".entrega");
  let limite = 6;
  const filtrar = () => {
    const selecionado = filtro.selectedIndex;
    document.querySelectorAll<HTMLElement>(".balanco-entregas").forEach((el, i) => el.hidden = i !== selecionado);
    let total = 0;
    for (const entrega of entregas) {
      const corresponde = !selecionado || Number(entrega.dataset.filtro) === selecionado;
      if (corresponde) total++;
      entrega.hidden = !corresponde || total > limite;
    }
    mais.hidden = total <= limite;
  };
  filtro.addEventListener("change", () => { limite = 6; filtrar(); });
  mais.addEventListener("click", () => { limite += 6; filtrar(); });
  filtrar();
}

const painel = document.querySelector<HTMLElement>("#versoes")!;
const versoes: Record<string, Versao[]> = JSON.parse(painel.dataset.versoes!);
const rotulos: Record<string, string> = JSON.parse(painel.dataset.rotulos!);
const nota = painel.querySelector<HTMLSelectElement>("#nota-versao")!;
const antes = painel.querySelector<HTMLSelectElement>("#versao-antes")!;
const depois = painel.querySelector<HTMLSelectElement>("#versao-depois")!;
const resultado = painel.querySelector<HTMLElement>("#diferencas")!;

// Trate inclusive o Markdown com HTML de edições antigas como texto inerte.
function mostrarMudancas(titulo: string, de: string, para: string) {
  const cabecalho = document.createElement("h4");
  cabecalho.textContent = titulo;
  resultado.append(cabecalho);
  if (de === para) {
    cabecalho.append(" · sem alterações");
    cabecalho.className = "igual";
    return;
  }
  const blocos = diffLines(de + "\n", para + "\n");
  for (const bloco of blocos) {
    if (!bloco.added && !bloco.removed) continue;
    const linha = document.createElement(bloco.added ? "ins" : "del");
    const marca = document.createElement("b");
    marca.textContent = bloco.added ? "+ Incluído" : "− Removido";
    linha.append(marca, bloco.value.trimEnd() || "Linha em branco");
    resultado.append(linha);
  }
}

function comparar() {
  const lista = versoes[nota.value] ?? [];
  resultado.replaceChildren();
  if (lista.length < 2) {
    resultado.textContent = "Ainda não há duas versões desta nota no histórico disponível.";
    return;
  }
  const de = lista[Number(antes.value)];
  const para = lista[Number(depois.value)];
  mostrarMudancas("Texto da nota", de.texto, para.texto);
  mostrarMudancas("Contexto e relações", de.contexto, para.contexto);
}

// Índices menores correspondem a edições mais recentes. A escolha de uma ponta
// mantém a outra quando possível, sempre em ordem cronológica.
function escolher(inicio: number, fim: number) {
  const lista = versoes[nota.value] ?? [];
  const opcao = (v: Versao, i: number) => new Option(rotulos[v.id], String(i));
  antes.replaceChildren(...lista.map(opcao).slice(1));
  depois.replaceChildren(...lista.map(opcao).slice(0, -1));
  antes.disabled = depois.disabled = lista.length < 2;
  antes.value = String(inicio);
  depois.value = String(fim);
  painel.querySelector<HTMLAnchorElement>("#ler-versao")!.href = "#" + nota.value;
  comparar();
}
antes.addEventListener("change", () => escolher(+antes.value, Math.min(+depois.value, +antes.value - 1)));
depois.addEventListener("change", () => escolher(Math.max(+antes.value, +depois.value + 1), +depois.value));
nota.addEventListener("change", () => escolher(1, 0));
for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-versao]")) {
  link.addEventListener("click", () => {
    nota.value = link.dataset.versao!;
    const fim = versoes[nota.value]?.findIndex(v => v.id === link.dataset.entrega) ?? -1;
    escolher(Math.max(0, fim) + 1, Math.max(0, fim));
  });
}
escolher(1, 0);
