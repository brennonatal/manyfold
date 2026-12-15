<script module lang="ts">
  import type { Registro } from "../../../core/registro";
  export type Cenario = { id: number; registro: Registro };
</script>

<script lang="ts">
  import { numero, percentual } from "./formatos";

  let { fixos, atual, remover, aplicar, encerrar }: {
    fixos: Cenario[];
    atual: Registro;
    remover: (id: number) => void;
    aplicar: (cenario: Cenario) => void;
    encerrar: () => void;
  } = $props();

  function linhas({parametros: p, resultados: res}: Registro) {
    return {
      "Horizonte T": p.T, "Taxa r": numero(p.r, 2), "Limiar k": p.k,
      "Amostra N": numero(p.N, 0), "Semente": p.semente, "λ": numero(p.lambda, 2),
      "Referência p": percentual(res.p), "Acertos": res.acertos,
      "Monte Carlo": percentual(res.frequencia, 2), "Inclinada q": percentual(res.q),
    };
  }
  const referencia = $derived(linhas(fixos[0].registro));
  const valores = $derived(linhas(atual));
  const chaves = $derived(Object.keys(valores) as (keyof typeof valores)[]);
  // Repetir a coluna atual a cada quatro cenários evita cortar colunas no PDF.
  const grupos = $derived.by(() => {
    const colunas = fixos.map(c => ({ ...c, valores: linhas(c.registro) }));
    const tabelas = [];
    for (let i = 0; i < colunas.length; i += 4) tabelas.push(colunas.slice(i, i + 4));
    return tabelas;
  });
</script>

<div class="comparacao">
  <div class="cabecalho-comparacao">
    <h4>Comparação de cenários</h4>
    <button onclick={encerrar}>Encerrar comparação</button>
  </div>
  <p class="mini-note">Os destaques indicam diferenças em relação ao primeiro cenário fixado. A comparação dura até recarregar a página.</p>
  {#each grupos as grupo}
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Medida</th>
            {#each grupo as c (c.id)}
              <th scope="col" data-fixo={c.id}>
                Fixo {c.id}
                <button class="remover" aria-label={`Remover cenário ${c.id}`} title="Remover da comparação" onclick={() => remover(c.id)}>×</button>
              </th>
            {/each}
            <th scope="col">Atual</th>
          </tr>
        </thead>
        <tbody>
          {#each chaves as chave}
            <tr>
              <td>{chave}</td>
              {#each grupo as c (c.id)}
                <td class:accent={c.valores[chave] !== referencia[chave]}>{c.valores[chave]}</td>
              {/each}
              <td class:accent={valores[chave] !== referencia[chave]}>{valores[chave]}</td>
            </tr>
          {/each}
        </tbody>
        <tfoot class="interativo">
          <tr>
            <td></td>
            {#each grupo as c (c.id)}
              <td><button aria-label={`Aplicar cenário ${c.id}`} onclick={() => aplicar(c)}>Aplicar</button></td>
            {/each}
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  {/each}
</div>
