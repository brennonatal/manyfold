<script lang="ts">
  import { esquerda, direita, percentual, y } from "./formatos";
  let { maximo = 1 }: { maximo?: number } = $props();
</script>

{#each [0, 1, 2, 3, 4] as i}
  {@const valor = (maximo * i) / 4}
  {@const altura = y(valor, maximo)}
  <path d={`M${esquerda} ${altura}H${direita}`} stroke="var(--line)" />
  <text x={esquerda - 8} y={altura + 4} text-anchor="end">{percentual(valor, 0)}</text>
{/each}
