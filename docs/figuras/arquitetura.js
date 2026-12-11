const fluxoArquitetura = String.raw`
<figure class="figure flow">
  <div class="tag">FIG. 02 / ARQUITETURA DO PROTÓTIPO</div>
  <div class="pipeline">
    <div class="node">
      <span>01</span>
      <strong>State &amp; Dynamics</strong>
      <small>Leis, estado inicial e ruído</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>02</span>
      <strong>Observer &amp; Policy</strong>
      <small>Observação, decisão e ação</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>03</span>
      <strong>Variant Generator</strong>
      <small>Trajetórias admissíveis</small>
    </div>
  </div>
  <div class="flow-turn">↓</div>
  <div class="pipeline second">
    <div class="node">
      <span>04</span>
      <strong>Sector Evaluator</strong>
      <small>Eventos e alinhamento</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>05</span>
      <strong>Measure Engine</strong>
      <small>Referência e reponderação</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>06</span>
      <strong>Inference &amp; Validation</strong>
      <small>Incerteza e calibração</small>
    </div>
  </div>
  <figcaption>
    O fluxo computa probabilidades condicionais ao modelo. A calibração exige dados
    observados e validação independente.
  </figcaption>
</figure>
`;
