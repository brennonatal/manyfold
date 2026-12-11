(() => {
  "use strict";

  const { esquerda, base, largura, numero, percentual, y, rotuloX, grade } = Graficos;
  const passos = document.getElementById("steps");
  const taxa = document.getElementById("rate");
  const limiar = document.getElementById("threshold");
  const tamanho = document.getElementById("sampleSize");
  const grafico = document.getElementById("mcPlot");
  let semente = 2026;

  // Em cada passo, a massa de um estado se divide entre permanecer e subir.
  function distribuicaoExata(horizonte, r) {
    let atual = [1];
    for (let passo = 0; passo < horizonte; passo++) {
      const proxima = Array(atual.length + 1).fill(0);
      atual.forEach((probabilidade, estado) => {
        proxima[estado] += probabilidade * (1 - r);
        proxima[estado + 1] += probabilidade * r;
      });
      atual = proxima;
    }
    return atual;
  }

  // Mulberry32 reproduz a mesma sequência de sorteios para uma dada semente.
  function gerador(semente) {
    let estado = semente >>> 0;
    return () => {
      estado = (estado + 0x6d2b79f5) >>> 0;
      let t = estado;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function simular(horizonte, r, n, semente) {
    const sortear = gerador(semente);
    const contagens = Array(horizonte + 1).fill(0);
    for (let i = 0; i < n; i++) {
      let estado = 0;
      for (let passo = 0; passo < horizonte; passo++) {
        if (sortear() < r) estado++;
      }
      contagens[estado]++;
    }
    return contagens.map((contagem) => contagem / n);
  }

  function probabilidadeDoSetor(distribuicao, k) {
    return distribuicao.slice(k).reduce((soma, valor) => soma + valor, 0);
  }

  function desenharDistribuicoes(exata, simulada, k) {
    const horizonte = exata.length - 1;
    const maximo = Math.ceil(Math.max(...exata, ...simulada) * 10) / 10;
    const intervalo = largura / exata.length;
    let desenho = grade(maximo);

    exata.forEach((probabilidade, estado) => {
      const x = esquerda + intervalo * (estado + 0.5);
      const topo = y(probabilidade, maximo);
      const cor = estado >= k ? "var(--accent)" : "var(--chart)";
      desenho += `
        <rect x="${x - intervalo * 0.38}" y="${topo}" width="${intervalo * 0.76}"
              height="${Math.max(0, base - topo)}" fill="${cor}" rx="2" opacity=".85"/>
        <circle cx="${x}" cy="${y(simulada[estado], maximo)}" r="3.2"
                fill="var(--accent2)" stroke="var(--bg)" stroke-width=".8"/>
      `;
      if (horizonte <= 16 || estado % 2 === 0 || estado === horizonte) {
        desenho += rotuloX(x, estado);
      }
    });
    grafico.innerHTML = desenho;
  }

  function atualizar() {
    const horizonte = passos.valueAsNumber;
    const r = taxa.valueAsNumber / 100;
    const n = tamanho.valueAsNumber;
    limiar.max = horizonte;
    if (limiar.valueAsNumber > horizonte) limiar.value = horizonte;
    const k = limiar.valueAsNumber;

    const exata = distribuicaoExata(horizonte, r);
    const simulada = simular(horizonte, r, n, semente);
    const p = probabilidadeDoSetor(exata, k);
    const estimativa = probabilidadeDoSetor(simulada, k);
    const erro = Math.abs(p - estimativa) * 100;

    document.getElementById("stepsOut").textContent = horizonte;
    document.getElementById("rateOut").textContent = percentual(r, 0);
    document.getElementById("thresholdOut").textContent = k;
    document.getElementById("sampleOut").textContent = numero(n, 0);
    document.getElementById("seedOut").textContent = semente;
    document.getElementById("exactMetric").textContent = percentual(p, 2);
    document.getElementById("mcMetric").textContent = percentual(estimativa, 2);
    document.getElementById("errMetric").textContent = `${numero(erro, 2)} p.p.`;
    desenharDistribuicoes(exata, simulada, k);
  }

  for (const controle of [passos, taxa, limiar, tamanho]) {
    controle.addEventListener("input", atualizar);
  }
  document.getElementById("resample").addEventListener("click", () => {
    semente++;
    atualizar();
  });
  atualizar();
})();
