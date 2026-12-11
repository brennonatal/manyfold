// Geometria comum aos dois SVGs com viewBox="0 0 640 260".
const Graficos = (() => {
  "use strict";

  const esquerda = 48;
  const direita = 640 - 18;
  const topo = 14;
  const base = 260 - 36;
  const largura = direita - esquerda;

  function numero(valor, casas = 1) {
    return valor.toLocaleString("pt-BR", {
      minimumFractionDigits: casas,
      maximumFractionDigits: casas,
    });
  }

  function percentual(probabilidade, casas = 1) {
    return numero(probabilidade * 100, casas) + "%";
  }

  function y(valor, maximo = 1) {
    return topo + (base - topo) * (1 - valor / maximo);
  }

  function rotulo(x, y, texto, ancora) {
    return `<text x="${x}" y="${y}" font-size="11" fill="var(--muted)" text-anchor="${ancora}">${texto}</text>`;
  }

  function rotuloX(x, texto, ancora = "middle") {
    return rotulo(x, base + 23, texto, ancora);
  }

  function grade(maximo = 1) {
    let linhas = "";
    for (let i = 0; i <= 4; i++) {
      const valor = (maximo * i) / 4;
      const altura = y(valor, maximo);
      linhas += `<path d="M${esquerda} ${altura}H${direita}" stroke="var(--line)" stroke-width="1"/>`;
      linhas += rotulo(esquerda - 8, altura + 4, percentual(valor, 0), "end");
    }
    return linhas;
  }

  return { esquerda, direita, topo, base, largura, numero, percentual, y, rotuloX, grade };
})();
