const laboratorioMedida = String.raw`
<div class="lab" id="laboratorio-medida">
  <div class="lab-header">
    <div>
      <span class="tag">LABORATÓRIO 01 / INTERATIVO</span>
      <h3>Alteração da medida de probabilidade</h3>
      <p>
        Explore a inclinação exponencial no caso binário. A curva não representa evidência
        empírica.
      </p>
    </div>
    <button class="small-btn" id="resetTilt" type="button">Restaurar</button>
  </div>
  <div class="lab-controls">
    <label for="p">
      Probabilidade de referência <output for="p" id="pOut">10%</output>
      <input id="p" max="99" min="1" step="1" type="range" value="10">
    </label>
    <label for="lambda">
      Coeficiente hipotético λ <output for="lambda" id="lOut">0,80</output>
      <input id="lambda" max="5" min="-5" step="0.05" type="range" value="0.8">
    </label>
  </div>
  <div class="stats">
    <div>
      <span>Referência p</span>
      <b id="pMetric">10%</b>
    </div>
    <div>
      <span>Medida inclinada q</span>
      <b class="accent" id="qMetric">19,8%</b>
    </div>
    <div>
      <span>Variação absoluta</span>
      <b id="deltaMetric">+9,8 p.p.</b>
    </div>
  </div>
  <div class="plot-wrap">
    <svg aria-label="Probabilidade modificada em função do coeficiente lambda" id="tiltPlot" role="img" viewBox="0 0 640 260"></svg>
  </div>
  <p class="mini-note">
    λ = 0 recupera a distribuição original. Alterar λ aqui impõe um efeito por definição;
    não o mede no mundo real.
  </p>
</div>
`;
