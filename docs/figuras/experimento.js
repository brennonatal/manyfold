const desenhoExperimental = String.raw`
<div class="figure">
  <div class="tag">FIG. 03 / DESENHO EXPERIMENTAL</div>
  <div class="experiment">
    <div class="node">
      <span>PRÉ-REGISTRO</span>
      <strong>Hipótese e alvo</strong>
      <small>Desfecho, amostra, análise</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node randomize">
      <strong>Randomização</strong>
      <small>Condição + alvo binário</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="experiment-split">
      <div class="node">
        <span>GRUPO ATIVO</span>
        <strong>Instrução de intenção</strong>
      </div>
      <div class="node">
        <span>GRUPO CONTROLE</span>
        <strong>Tarefa neutra</strong>
      </div>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node">
      <strong>QRNG isolado</strong>
      <small>Resultados inacessíveis durante a sessão</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node">
      <span>ANÁLISE CEGA</span>
      <strong>Comparação q₁ vs. q₀</strong>
      <small>Incerteza, vieses e replicação</small>
    </div>
  </div>
</div>
`;
