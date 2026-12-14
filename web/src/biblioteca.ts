export {};

const busca = document.querySelector<HTMLInputElement>("#busca-fontes")!;
const tipo = document.querySelector<HTMLSelectElement>("#tipo-fonte")!;
const total = document.querySelector<HTMLOutputElement>("#total-fontes")!;
const limpar = document.querySelector<HTMLButtonElement>("#limpar-fontes")!;
const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const fontes = Array.from(document.querySelectorAll<HTMLElement>("#biblioteca .fonte"), item => ({
  item, texto: normalizar(item.textContent + " " + (item.querySelector("a[target]")?.getAttribute("href") ?? "")),
}));

function filtrar() {
  const termos = normalizar(busca.value.trim()).split(/\s+/);
  let n = 0;
  for (const { item, texto } of fontes) {
    const corresponde = !tipo.value || item.dataset.tipo === tipo.value;
    item.hidden = !corresponde || !termos.every(termo => texto.includes(termo));
    if (!item.hidden) n++;
  }
  total.value = n === 0 ? "Nenhuma fonte encontrada" : n === 1 ? "1 fonte" : n + " fontes";
  limpar.hidden = n > 0;
}

busca.addEventListener("input", filtrar);
tipo.addEventListener("change", filtrar);
limpar.addEventListener("click", () => {
  tipo.value = busca.value = "";
  filtrar();
  busca.focus();
});
filtrar();
