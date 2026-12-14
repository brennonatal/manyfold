<script lang="ts">
  import { distribuicaoInclinada } from "../../../core/inclinacao";
  import { esquerda, base, largura, percentual, y } from "./formatos";
  import Grade from "./Grade.svelte";

  let { exata, contagens, N, k, lambda, ampliar }: {
    exata: number[]; contagens: number[]; N: number; k: number; lambda: number; ampliar: boolean;
  } = $props();

  const inclinada = $derived(distribuicaoInclinada(exata, k, lambda));
  const inicio = $derived(ampliar ? k : 0);
  const estados = $derived(exata.slice(inicio));
  const pico = $derived(Math.max(...estados, ...inclinada.slice(inicio), Math.max(...contagens.slice(inicio)) / N));
  // Só a janela e a escala do eixo mudam no detalhe. As massas continuam
  // relativas a todos os estados, inclusive no caso de um único estado.
  const maximo = $derived.by(() => {
    const unidade = 10 ** Math.floor(Math.log10(pico));
    const passo = [1, 2, 3, 4, 6, 8].find(n => n * unidade >= pico) ?? 10;
    return Math.min(1, passo * unidade);
  });
  const intervalo = $derived(largura / estados.length);
  const barra = $derived(Math.min(76, intervalo * 0.72));
</script>

<div class="plot-wrap histograma">
  <svg aria-label={`Distribuição final de referência, simulada e inclinada. Estados de ${inicio} a ${exata.length-1}.`} id="mcPlot" role="img" viewBox={ampliar ? "-80 0 720 260" : "-30 0 670 260"}>
    <Grade {maximo} />
    {#each estados as probabilidade, i}
      {@const s = inicio + i}
      {@const x = esquerda + intervalo * (i + 0.5)}
      {@const topo = y(probabilidade, maximo)}
      {@const altura = y(inclinada[s], maximo)}
      <rect x={x - barra / 2} y={topo} width={barra} height={Math.max(0, base - topo)}
        fill={s >= k ? "var(--accent)" : "var(--chart)"} rx="2" opacity=".62">
        <title>Estado {s} · Referência {percentual(probabilidade)}</title>
      </rect>
      <path class="massa-inclinada" d={`M${x-barra/2} ${altura} h${barra}`} stroke="var(--text)" stroke-width="2.5" stroke-linecap="round">
        <title>Estado {s} · Inclinada {percentual(inclinada[s])}</title>
      </path>
      <circle cx={x} cy={y(contagens[s] / N, maximo)} r="3.6" fill="var(--accent2)" stroke="var(--bg)" stroke-width="1">
        <title>Estado {s} · {contagens[s]} trajetórias</title>
      </circle>
      {#if estados.length <= 17 || (i % 2 === 0 && i < estados.length - 2) || s === exata.length - 1}
        <text x={x} y={base+23} text-anchor="middle" class:alvo={s >= k}>{s}</text>
      {/if}
    {/each}
  </svg>
</div>
<div class="legend">
  <span><i class="swatch"></i>Referência no setor</span>
  {#if !ampliar}<span><i class="swatch other"></i>Fora do setor</span>{/if}
  <span><i class="swatch dot"></i>Monte Carlo</span>
  <span><i class="swatch traco"></i>Inclinada exata</span>
</div>
<p class="mini-note">
  {#if ampliar}Detalhe do setor a partir de k = {k}. A escala se ajusta ao maior valor visível. {/if}
  Cada coluna corresponde a um estado final. O traço mostra a massa após a inclinação imposta por λ.
</p>
<details class="valores-estados">
  <summary>Valores por estado</summary>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Estado</th><th>Referência</th><th>Monte Carlo</th><th>Inclinada</th></tr></thead>
      <tbody>
        {#each estados as massa, i}
          {@const s = inicio + i}
          <tr>
            <td class:accent={s >= k}>{s}</td><td>{percentual(massa)}</td>
            <td>{percentual(contagens[s] / N)}</td><td>{percentual(inclinada[s])}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</details>
