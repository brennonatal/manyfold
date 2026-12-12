<script lang="ts">
  import { esquerda, base, largura, y } from "./formatos";
  import Grade from "./Grade.svelte";
  let { exata, contagens, N, k }: { exata: number[]; contagens: number[]; N: number; k: number } = $props();
  const maximo = $derived(Math.ceil(Math.max(...exata, Math.max(...contagens) / N) * 10) / 10);
  const intervalo = $derived(largura / exata.length);
</script>

<div class="plot-wrap">
  <svg aria-label="Distribuições exata e simulada do estado final" id="mcPlot" role="img" viewBox="0 0 640 260">
    <Grade {maximo} />
    {#each exata as probabilidade, s}
      {@const x = esquerda + intervalo * (s + 0.5)}
      {@const topo = y(probabilidade, maximo)}
      <rect x={x - intervalo * 0.38} y={topo} width={intervalo * 0.76}
        height={Math.max(0, base - topo)} fill={s >= k ? "var(--accent)" : "var(--chart)"} rx="2" opacity=".85" />
      <circle cx={x} cy={y(contagens[s] / N, maximo)} r="3.2" fill="var(--accent2)" stroke="var(--bg)" stroke-width=".8">
        <title>Estado {s} · {contagens[s]} trajetórias</title>
      </circle>
      {#if exata.length <= 17 || s % 2 === 0 || s === exata.length - 1}
        <text x={x} y={base+23} text-anchor="middle">{s}</text>
      {/if}
    {/each}
  </svg>
</div>
<div class="legend">
  <span><i class="swatch"></i>Setor-alvo (exata)</span>
  <span><i class="swatch other"></i>Outros estados (exata)</span>
  <span><i class="swatch dot"></i>Frequência simulada</span>
</div>
