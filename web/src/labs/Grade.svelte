<script lang="ts">
  import { esquerda, direita, y } from "./formatos";
  let { maximo = 1 }: { maximo?: number } = $props();
  const eixo = new Intl.NumberFormat("pt-BR", { style: "percent", maximumSignificantDigits: 3 });
  function rotulo(p: number) {
    return p > 0 && p < 1e-5 ? (p * 100).toExponential(1).replace(".", ",") + "%" : eixo.format(p);
  }
</script>

{#each [0, 1, 2, 3, 4] as i}
  {@const valor = (maximo * i) / 4}
  {@const altura = y(valor, maximo)}
  <path d={`M${esquerda} ${altura}H${direita}`} stroke="var(--line)" />
  <text x={esquerda - 8} y={altura + 4} text-anchor="end">{rotulo(valor)}</text>
{/each}
