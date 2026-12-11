<script lang="ts">
  import type { Registro } from "../../../core/registro";
  import { numero, percentual } from "./formatos";
  let { fixo, atual }: { fixo: Registro; atual: Registro } = $props();

  function linhas({parametros: p, resultados: res}: Registro) {
    return {
      "Horizonte T": p.T, "Taxa r": numero(p.r, 2), "Limiar k": p.k,
      "Amostra N": numero(p.N, 0), "Semente": p.semente, "λ": numero(p.lambda, 2),
      "Referência p": percentual(res.p), "Acertos": res.acertos,
      "Monte Carlo": percentual(res.frequencia, 2), "Inclinada q": percentual(res.q),
    };
  }
  const a = $derived(linhas(fixo));
  const b = $derived(linhas(atual));
  const chaves = $derived(Object.keys(a) as (keyof typeof a)[]);
</script>

<div class="table-wrap comparacao">
  <table>
    <thead><tr><th>Comparação</th><th>Fixo</th><th>Atual</th></tr></thead>
    <tbody>
      {#each chaves as chave}
        <tr><td>{chave}</td><td>{a[chave]}</td><td class:accent={a[chave] !== b[chave]}>{b[chave]}</td></tr>
      {/each}
    </tbody>
  </table>
</div>
