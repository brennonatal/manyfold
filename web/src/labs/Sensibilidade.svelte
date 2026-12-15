<script lang="ts">
  import { sensibilidade, type Eixo } from "../../../core/sensibilidade";
  import { esquerda, topo, base, largura, numero, percentual, tetoGrafico, y } from "./formatos";
  import Grade from "./Grade.svelte";

  let { exata, contagens, k, lambda, selecionar }: {
    exata: number[]; contagens: number[]; k: number; lambda: number;
    selecionar: (eixo: Eixo, valor: number) => void;
  } = $props();

  let eixo = $state<Eixo>("k");
  let tabela = $state(false);
  let janela = $state<HTMLDivElement>();
  let grafico: SVGSVGElement;
  // Mover a seleção não obriga a recalcular a curva inteira.
  const pontos = $derived(sensibilidade(exata, contagens, eixo === "k" ? { eixo, lambda } : { eixo, k }));
  const ultimo = $derived(pontos.length - 1);
  const indice = $derived(pontos.findIndex(d => d.valor === (eixo === "k" ? k : lambda)));
  const atual = $derived(pontos[indice]);
  const maximo = $derived(tetoGrafico(Math.max(...pontos.map(d => Math.max(d.p, d.frequencia, d.q)))));
  const passo = $derived(eixo === "k" ? Math.ceil(ultimo / 11) : 40);
  const simbolo = $derived(eixo === "k" ? "k" : "λ");
  const rotulo = (valor: number) => numero(valor, eixo === "k" ? 0 : 2);
  const x = (i: number) => esquerda + i * largura / ultimo;
  const linha = (chave: "p" | "q" | "frequencia") =>
    pontos.map((ponto, i) => `${x(i)},${y(ponto[chave], maximo)}`).join(" ");

  function mover(i: number) {
    selecionar(eixo, pontos[Math.max(0, Math.min(i, ultimo))].valor);
  }

  // Mantenha a seleção visível sem rolar o restante da página.
  $effect(() => {
    if (!janela) return;
    const linha = janela.querySelectorAll<HTMLTableRowElement>("tbody tr")[indice];
    if (!linha) return;
    const y = linha.offsetTop - janela.scrollTop;
    if (y < linha.offsetHeight || y + linha.offsetHeight > janela.clientHeight) {
      janela.scrollTop = linha.offsetTop - (janela.clientHeight - linha.offsetHeight) / 2;
    }
  });

  function apontar(e: PointerEvent & { currentTarget: HTMLDivElement }) {
    if (e.type === "pointerdown" && e.button === 0) e.currentTarget.setPointerCapture(e.pointerId);
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const matriz = grafico.getScreenCTM();
    if (!matriz) return;
    const posicao = new DOMPoint(e.clientX, e.clientY).matrixTransform(matriz.inverse());
    mover(Math.round((posicao.x - esquerda) * ultimo / largura));
  }

  function navegar(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowRight": case "ArrowUp": mover(indice + 1); break;
      case "ArrowLeft": case "ArrowDown": mover(indice - 1); break;
      case "Home": mover(0); break;
      case "End": mover(ultimo); break;
      default: return;
    }
    e.preventDefault();
  }
</script>

<div class="sensibilidade">
  <div class="eixo">
    <div class="alternador interativo">
      <button aria-pressed={eixo === "k"} onclick={() => eixo = "k"}>Limiar k</button>
      <button aria-pressed={eixo === "lambda"} onclick={() => eixo = "lambda"}>Inclinação λ</button>
    </div>
    <strong>{simbolo} = {rotulo(atual.valor)}</strong>
  </div>
  <div class="plot-wrap" role="slider" tabindex="0" aria-label={`Sensibilidade a ${simbolo}`}
    aria-valuemin={pontos[0].valor} aria-valuemax={pontos[ultimo].valor} aria-valuenow={atual.valor}
    aria-valuetext={`${simbolo} = ${rotulo(atual.valor)}. Referência ${percentual(atual.p)}, Monte Carlo ${percentual(atual.frequencia, 2)}, inclinada ${percentual(atual.q)}.`}
    onpointerdown={apontar} onpointermove={apontar} onkeydown={navegar}>
    <svg bind:this={grafico} id="sensitivityPlot" data-eixo={eixo} data-valor={atual.valor}
      viewBox={maximo < 0.1 ? "-80 0 720 260" : "-30 0 670 260"} aria-hidden="true">
      <Grade {maximo} />
      <path d={`M${x(indice)} ${topo}V${base}`} stroke="var(--sub)" stroke-dasharray="4 4" />
      <polyline points={linha("p")} stroke="var(--text)" stroke-width="2" fill="none" />
      <polyline points={linha("q")} stroke="var(--accent)" stroke-width="3" fill="none" />
      {#if eixo === "lambda"}
        <polyline points={linha("frequencia")} stroke="var(--accent2)" stroke-width="3" stroke-dasharray="2 5" fill="none" />
      {/if}
      {#each pontos as ponto, i}
        {#if eixo === "k"}
          <circle cx={x(i)} cy={y(ponto.frequencia, maximo)} r="3.8" fill="var(--accent2)" />
        {/if}
        {#if i === ultimo || (i % passo === 0 && i <= ultimo - passo)}
          <text x={x(i)} y={base + 23} text-anchor="middle">{ponto.valor}</text>
        {/if}
      {/each}
      <circle cx={x(indice)} cy={y(atual.p, maximo)} r="7" fill="var(--text)" />
      <circle cx={x(indice)} cy={y(atual.q, maximo)} r="6" fill="var(--accent)" stroke="var(--bg)" />
      <circle cx={x(indice)} cy={y(atual.frequencia, maximo)} r="4.5" fill="var(--accent2)" stroke="var(--bg)" />
    </svg>
  </div>
  <div class="legend">
    <span><i class="swatch traco"></i>Referência p</span>
    <span><i class="swatch dot"></i>Monte Carlo</span>
    <span><i class="swatch"></i>Inclinada q</span>
  </div>
  <p class="mini-note">
    {#if eixo === "k"}
      Cada limiar k reclassifica a mesma amostra. A inclinação permanece em λ = {numero(lambda, 2)}.
    {:else}
      Com k = {k} e a mesma amostra, variar λ altera apenas q por definição.
    {/if}
    <span class="interativo">Selecione um ponto no gráfico ou use as setas do teclado.</span>
  </p>
  <details class="valores-estados" bind:open={tabela}>
    <summary>Valores por {eixo === "k" ? "limiar" : "inclinação"}</summary>
    {#if tabela}
      <div class="table-wrap" bind:this={janela}>
        <table>
          <thead><tr><th>{simbolo}</th><th>Referência</th><th>Monte Carlo</th><th>Inclinada</th></tr></thead>
          <tbody>
            {#each pontos as ponto, i}
              <tr aria-current={i === indice ? "true" : undefined}>
                <td><button onclick={() => mover(i)}>{rotulo(ponto.valor)}</button></td>
                <td>{percentual(ponto.p)}</td><td>{percentual(ponto.frequencia, 2)}</td><td>{percentual(ponto.q)}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </details>
</div>
