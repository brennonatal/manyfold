export {};

const painel = document.getElementById("series-execucoes")!;
const escala = painel.querySelector<HTMLSelectElement>("#escala-execucoes")!;
const grupo = painel.querySelector<HTMLSelectElement>("#grupo-execucoes");
const series = painel.querySelectorAll<HTMLElement>(".serie-execucoes");

function atualizar() {
  painel.dataset.escala = escala.value;
  series.forEach((serie, indice) => {
    serie.hidden = indice !== Number(grupo?.value ?? 0);
    const filtro = serie.querySelector<HTMLSelectElement>(".filtro-execucoes")?.value;
    for (const ponto of serie.querySelectorAll<HTMLElement>(".ponto-serie")) {
      ponto.hidden = !!filtro && filtro !== ponto.dataset.registro;
    }
  });
}

painel.addEventListener("change", atualizar);
atualizar();
