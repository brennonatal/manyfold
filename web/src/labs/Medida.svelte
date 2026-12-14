<script lang="ts">
  import { medidaInclinada } from "../../../core/modelo";
  import { esquerda, direita, topo, base, largura, numero, percentual, y } from "./formatos";
  import Grade from "./Grade.svelte";

  let referencia = $state(10);
  let lambda = $state(0.8);
  const p = $derived(referencia / 100);
  const q = $derived(medidaInclinada(p, lambda));
  const x = (l: number) => esquerda + ((l + 5) / 10) * largura;
  const curva = $derived(Array.from({ length: 101 }, (_, i) => {
    const l = -5 + i / 10;
    return `${x(l).toFixed(1)},${y(medidaInclinada(p, l)).toFixed(1)}`;
  }).join(" "));
</script>

<div class="lab">
  <div class="lab-header">
    <div>
      <span class="tag">RESULTADO ANALÍTICO</span>
      <h3>Alteração da medida de probabilidade</h3>
      <p>Explore a inclinação exponencial no caso binário. A curva não representa evidência empírica.</p>
    </div>
    <button class="small-btn" id="resetTilt" onclick={() => { referencia = 10; lambda = 0; }}>Repor p = 10% e λ = 0</button>
  </div>
  <div class="bancada">
    <div class="ajustes">
      <h4>Parâmetros</h4>
      <div class="lab-controls">
        <label for="p">
          Probabilidade de referência <output for="p" id="pOut">{percentual(p, 0)}</output>
          <input id="p" max="99" min="1" step="1" type="range" bind:value={referencia}>
        </label>
        <label for="lambda">
          Coeficiente hipotético λ <output for="lambda" id="lOut">{numero(lambda, 2)}</output>
          <input id="lambda" max="5" min="-5" step="0.05" type="range" bind:value={lambda}>
        </label>
      </div>
      <p class="mini-note">A linha tracejada marca p. O ponto na curva dá a probabilidade q para o valor de λ selecionado.</p>
    </div>
    <div class="resultados">
      <div class="stats" aria-live="polite">
        <div><span>Referência p</span><b id="pMetric">{percentual(p, 0)}</b></div>
        <div><span>Medida inclinada q</span><b class="accent" id="qMetric">{percentual(q, 1)}</b></div>
        <div><span>Variação absoluta</span><b id="deltaMetric">{q > p ? "+" : ""}{numero((q-p)*100)} p.p.</b></div>
      </div>
      <div class="plot-wrap">
        <svg aria-label="Probabilidade modificada em função do coeficiente lambda" id="tiltPlot" role="img" viewBox="0 0 640 260">
          <Grade />
          {#each [-5,-4,-2,0,2,4,5] as l}
            <text x={x(l)} y={base+23} text-anchor="middle">{l}</text>
          {/each}
          <text x={direita-14} y={base+23} text-anchor="end">λ</text>
          <path d={`M${x(0)} ${topo}V${base}`} stroke="var(--line)" stroke-dasharray="3 5"/>
          <path d={`M${esquerda} ${y(p)}H${direita}`} stroke="var(--chart)" stroke-dasharray="5 5"/>
          <polyline points={curva} stroke="var(--accent)" stroke-width="2.7" fill="none"/>
          <path d={`M${x(lambda)} ${base}V${y(q)}`} stroke="var(--accent)" stroke-opacity=".6" stroke-dasharray="4 4"/>
          <circle cx={x(lambda)} cy={y(q)} r="5.5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2"/>
        </svg>
      </div>
    </div>
  </div>
  <p class="mini-note">λ = 0 recupera a distribuição original. Alterar λ aqui impõe um efeito por definição. A simulação não o mede no mundo real.</p>
  <a class="proximo" href="#laboratorio-monte-carlo">Aplicar a fórmula a um setor de trajetórias →</a>
</div>
