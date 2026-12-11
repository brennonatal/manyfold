<script lang="ts">
  import { percentual } from "./formatos";
  let { linhas, r, k }: { linhas: number[][]; r: number; k: number } = $props();
  const T = $derived(linhas.length - 1);
  const x = (t: number) => 28 + t * 496 / T;
  const y = (s: number) => 284 - s * 254 / T;
  const intervalo = $derived(Math.ceil(T / 14));
</script>

<div class="plot-wrap rede">
  <svg role="img" aria-label={`Rede de estados ao longo de ${T} passos. Setor final de ${k} a ${T}. A espessura cresce com a massa de referência.`} viewBox="0 0 640 324">
    <rect x="513" y="19" width="123" height={y(k)-19+Math.min(10,124/T)} rx="7" fill="var(--accent)" opacity=".1" />
    <text x="28" y="31" class="titulo-rede">S<tspan dy="3" font-size="12">{T}</tspan><tspan dx="4" dy="-3">≥ {k}</tspan></text>
    <text x="28" y="51">setor final</text>
    <text x="524" y="12" text-anchor="middle">s</text>
    <text class="massa" x="632" y="12" text-anchor="end">P₀(S<tspan dy="2" font-size="9">T</tspan><tspan dy="-2"> = s)</tspan></text>
    {#each linhas as linha, t}
      <path d={`M${x(t)} ${y(t)}V294`} stroke="var(--line)" stroke-dasharray="2 4" />
      {#if t === T || (t % intervalo === 0 && T-t >= intervalo)}
        <text x={x(t)} y="311" text-anchor="middle">{t}</text>
      {/if}
      {#if t < T}
        {#each linha as massa, s}
          {#each [1-r, r] as taxa, subida}
            {@const fluxo = massa * taxa}
            <line x1={x(t)} y1={y(s)} x2={x(t+1)} y2={y(s+subida)}
              stroke={t+1 === T && s+subida >= k ? "var(--accent)" : "var(--chart)"}
              stroke-width={0.55 + Math.min(11, 225/T) * Math.sqrt(fluxo)}
              stroke-opacity={0.45 + 0.55 * Math.sqrt(fluxo)}>
              <title>t = {t} · {s} → {s+subida} · {percentual(fluxo)}</title>
            </line>
          {/each}
        {/each}
      {/if}
    {/each}
    {#each linhas as linha, t}
      {#each linha as massa, s}
        {@const alvo = t === T && s >= k}
        <circle cx={x(t)} cy={y(s)} r={Math.min(4.5, 72/T)} stroke-width="1.2"
          stroke={alvo ? "var(--accent)" : "var(--chart)"} fill={alvo ? "var(--accent)" : "var(--panel)"}>
          <title>t = {t} · S = {s} · {percentual(massa)}</title>
        </circle>
        {#if t === T && (s === k || (s % intervalo === 0 && Math.abs(s-k) >= intervalo))}
          <text x="535" y={y(s)+4} class:alvo>{s}</text>
          <text class="massa" x="632" y={y(s)+4} class:alvo text-anchor="end">{percentual(massa, 1)}</text>
        {/if}
      {/each}
    {/each}
    <text x="632" y="311" text-anchor="end"><tspan class="massa">tempo</tspan><tspan dx="6">t</tspan></text>
  </svg>
</div>
<p class="mini-note">Cada coluna é um passo. O traço engrossa com a massa de referência que passa pela conexão (escala de raiz quadrada). O verde marca os estados finais do setor.</p>
