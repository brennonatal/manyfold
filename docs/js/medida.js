(() => {
  "use strict";

  const { esquerda, direita, topo, base, largura, numero, percentual, y, rotuloX, grade } = Graficos;
  const referencia = document.getElementById("p");
  const coeficiente = document.getElementById("lambda");
  const grafico = document.getElementById("tiltPlot");

  function medidaInclinada(p, lambda) {
    const peso = p * Math.exp(lambda);
    return peso / (1 - p + peso);
  }

  function x(lambda) {
    return esquerda + ((lambda + 5) / 10) * largura;
  }

  function desenharCurva(p, lambda, q) {
    const pontos = Array.from({ length: 101 }, (_, indice) => {
      const valor = -5 + indice / 10;
      return `${x(valor).toFixed(1)},${y(medidaInclinada(p, valor)).toFixed(1)}`;
    });

    let eixos = grade();
    for (const valor of [-5, -4, -2, 0, 2, 4, 5]) {
      eixos += rotuloX(x(valor), valor);
    }
    grafico.innerHTML = `
      ${eixos}
      <path d="M${x(0)} ${topo}V${base}" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 5"/>
      <path d="M${esquerda} ${y(p)}H${direita}" stroke="var(--chart)" stroke-dasharray="5 5"/>
      <path d="M${pontos.join(" L")}" stroke="var(--accent)" stroke-width="2.7" fill="none"/>
      <path d="M${x(lambda)} ${base}V${y(q)}" stroke="var(--accent)" stroke-opacity=".6" stroke-dasharray="4 4"/>
      <circle cx="${x(lambda)}" cy="${y(q)}" r="5.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/>
      ${rotuloX(direita, "λ", "end")}
    `;
  }

  function atualizar() {
    const p = referencia.valueAsNumber / 100;
    const lambda = coeficiente.valueAsNumber;
    const q = medidaInclinada(p, lambda);
    const variacao = (q - p) * 100;
    const sinal = variacao > 0 ? "+" : "";

    document.getElementById("pOut").textContent = percentual(p, 0);
    document.getElementById("lOut").textContent = numero(lambda, 2);
    document.getElementById("pMetric").textContent = percentual(p, 0);
    document.getElementById("qMetric").textContent = percentual(q);
    document.getElementById("deltaMetric").textContent = `${sinal}${numero(variacao)} p.p.`;
    desenharCurva(p, lambda, q);
  }

  referencia.addEventListener("input", atualizar);
  coeficiente.addEventListener("input", atualizar);
  document.getElementById("resetTilt").addEventListener("click", () => {
    referencia.value = 10;
    coeficiente.value = 0;
    atualizar();
  });
  atualizar();
})();
