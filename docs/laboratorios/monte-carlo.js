const laboratorioMonteCarlo = String.raw`
<div class="lab" id="laboratorio-monte-carlo">
  <div class="lab-header">
    <div>
      <span class="tag">LABORATÓRIO 02 / INTERATIVO</span>
      <h3>Um universo de trajetórias discretas</h3>
      <p>
        A cada passo, o estado sobe uma unidade com probabilidade r; caso contrário,
        permanece. O setor A é definido por S<sub>T</sub> ≥ k, com S<sub>0</sub> = 0.
      </p>
    </div>
    <button class="small-btn" id="resample" type="button">Nova amostra</button>
  </div>
  <div class="lab-controls mc-controls">
    <label for="steps">
      Horizonte T <output for="steps" id="stepsOut">12</output>
      <input id="steps" max="30" min="4" step="1" type="range" value="12">
    </label>
    <label for="rate">
      Transição r <output for="rate" id="rateOut">45%</output>
      <input id="rate" max="95" min="5" step="1" type="range" value="45">
    </label>
    <label for="threshold">
      Setor-alvo k <output for="threshold" id="thresholdOut">8</output>
      <input id="threshold" max="12" min="1" step="1" type="range" value="8">
    </label>
    <label for="sampleSize">
      Trajetórias N <output for="sampleSize" id="sampleOut">5.000</output>
      <input id="sampleSize" max="20000" min="100" step="100" type="range" value="5000">
    </label>
  </div>
  <div class="stats">
    <div>
      <span>Probabilidade exata</span>
      <b class="accent" id="exactMetric">—</b>
    </div>
    <div>
      <span>Monte Carlo</span>
      <b id="mcMetric">—</b>
    </div>
    <div>
      <span>Erro absoluto</span>
      <b id="errMetric">—</b>
    </div>
  </div>
  <div class="plot-wrap">
    <svg aria-label="Distribuições exata e simulada do estado final" id="mcPlot" role="img" viewBox="0 0 640 260"></svg>
  </div>
  <div class="legend">
    <span><i class="swatch target"></i>Setor-alvo (exata)</span>
    <span><i class="swatch other"></i>Outros estados (exata)</span>
    <span><i class="swatch dot"></i>Frequência simulada</span>
  </div>
  <p class="mini-note">
    A distribuição exata é binomial; a simulação usa um gerador pseudoaleatório com semente
    <span id="seedOut">2026</span>. Não há alteração por intenção (λ = 0).
  </p>
</div>
`;
