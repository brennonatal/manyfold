<script lang="ts">
  import { onMount } from "svelte";
  import { apurar, distribuicoes, simular, type Parametros } from "../../../core/modelo";
  import { lerCenario, lerRegistro, PADRAO, registrar, urlCenario, type Registro } from "../../../core/registro";
  import { erroAbsoluto, ficha, numero, percentual } from "./formatos";
  import Rede from "./Rede.svelte";
  import Histograma from "./Histograma.svelte";
  import Comparacao from "./Comparacao.svelte";

  const c = $state({ ...PADRAO });
  // As dependências são propriedades individuais. k e λ nunca disparam sorteios.
  const linhas = $derived(distribuicoes(c.T, c.r));
  const contagens = $derived(simular(c.T, c.r, c.N, c.semente));
  const res = $derived(apurar(linhas[c.T], contagens, c.k, c.lambda));
  const registro = $derived(registrar(c, res));
  let agente = $state(false);
  let histograma = $state(false);
  let ampliar = $state(false);
  let fixo = $state.raw<Registro | null>(null);
  let mensagem = $state("");
  let link = $state("");
  let arquivo: HTMLInputElement;
  let seed: HTMLInputElement;

  function abrir(parametros: Parametros, aviso: string) {
    Object.assign(c, parametros);
    seed.value = String(c.semente);
    mensagem = aviso;
    link = "";
  }

  onMount(() => {
    try {
      const parametros = lerCenario(location.href);
      if (parametros) abrir(parametros, "Cenário reproduzido pelo link.");
    } catch (erro) {
      mensagem = (erro as Error).message + " Exibindo o cenário padrão.";
    }

    // Repetir a mesma URL apenas muda a âncora. Aplique o registro mesmo
    // nesse caso e preserve uma comparação em curso sem recarregar a página.
    const execucoes = document.querySelectorAll<HTMLAnchorElement>(".execucao a.primary");
    function reproduzir(evento: MouseEvent) {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      const destino = evento.currentTarget as HTMLAnchorElement;
      if (!fixo && destino.search !== location.search) return;
      evento.preventDefault();
      agente = false;
      abrir(lerCenario(destino.href)!, "Execução reproduzida.");
      if (location.protocol !== "file:") {
        history.replaceState(history.state, "", destino.search + location.hash);
      }
      location.hash = destino.hash;
    }
    execucoes.forEach(a => a.addEventListener("click", reproduzir));
    return () => execucoes.forEach(a => a.removeEventListener("click", reproduzir));
  });

  function ajustarSemente() {
    if (seed.validity.valid) c.semente = seed.valueAsNumber;
    else mensagem = "Semente inválida. A simulação mantém a semente " + c.semente + ".";
  }

  async function importar() {
    const entrada = arquivo.files?.[0];
    if (!entrada) return;
    try {
      if (entrada.size > 32768) throw Error("Arquivo maior que 32 KiB.");
      const dados = lerRegistro(await entrada.text());
      abrir(dados.parametros, "JSON verificado. A reprodução confere com o registro.");
    } catch (erro) {
      mensagem = (erro as Error).message + " Cenário mantido.";
    } finally {
      arquivo.value = "";
    }
  }

  function exportar() {
    const a = document.createElement("a");
    const blob = new Blob([JSON.stringify(registro, null, 2) + "\n"], { type: "application/json" });
    a.href = URL.createObjectURL(blob);
    a.download = `manyfold-t${c.T}-k${c.k}-s${c.semente}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function copiar(texto: string, aviso: string) {
    try {
      await navigator.clipboard.writeText(texto);
      mensagem = aviso;
    } catch {
      mensagem = "Selecione o texto exibido e copie manualmente.";
    }
  }

  function compartilhar() {
    link = urlCenario(location.href, c);
    copiar(link, "Link do cenário copiado.");
  }

  function mostrarDistribuicao(ampliada: boolean) {
    histograma = true;
    ampliar = ampliada;
  }

  function limparAvisos() {
    link = "";
    mensagem = "";
  }
</script>

<div class="lab trajetorias">
  <div class="lab-header">
    <div>
      <span class="tag">SIMULAÇÃO SINTÉTICA</span>
      <h3>Trajetórias e setores</h3>
    </div>
    <div class="atalhos-lab interativo">
      <div class="alternador">
        <button aria-pressed={!agente} onclick={() => { agente = false; limparAvisos(); }}>Explorar</button>
        <button aria-pressed={agente} onclick={() => { agente = true; limparAvisos(); }}>Para o agente</button>
      </div>
      <button class="fixar" aria-pressed={!!fixo} onclick={() => fixo = fixo ? null : registro}>
        {fixo ? "Encerrar comparação" : "Fixar para comparar"}
      </button>
    </div>
  </div>

  <div class:oculto={agente} class="explorar bancada">
    <div class="ajustes">
      <h4>Parâmetros</h4>
      <div class="lab-controls mc-controls" oninputcapture={limparAvisos}>
        <label for="steps">
          Horizonte T <output id="stepsOut" for="steps">{c.T}</output>
          <input id="steps" max="30" min="4" step="1" type="range" value={c.T}
            oninput={e => { c.T = e.currentTarget.valueAsNumber; c.k = Math.min(c.k, c.T); }}>
        </label>
        <label for="rate">
          Transição r <output id="rateOut" for="rate">{percentual(c.r, 0)}</output>
          <input id="rate" max="0.95" min="0.05" step="0.01" type="range" bind:value={c.r}>
        </label>
        <label for="threshold">
          Limiar k <output id="thresholdOut" for="threshold">{c.k}</output>
          <input id="threshold" max={c.T} min="1" step="1" type="range" bind:value={c.k}>
        </label>
        <label for="sampleSize">
          Trajetórias N <output id="sampleOut" for="sampleSize">{numero(c.N, 0)}</output>
          <input id="sampleSize" max="20000" min="100" step="100" type="range" bind:value={c.N}>
        </label>
        <label for="tilt">
          Inclinação λ <output for="tilt" id="tiltOut">{numero(c.lambda, 2)}</output>
          <input id="tilt" max="5" min="-5" step="0.05" type="range" bind:value={c.lambda}>
        </label>
        <label for="seed">Semente <output id="seedOut" for="seed">{c.semente}</output>
          <input type="number" required min="0" max="4294967295" step="1" id="seed" bind:this={seed}
            value={c.semente} oninput={ajustarSemente} onblur={() => seed.value = String(c.semente)}>
        </label>
      </div>
      <div class="acoes interativo">
        <button id="resample" onclick={() => abrir({...c, semente: (c.semente + 1) >>> 0}, "Nova semente. A distribuição de referência foi mantida.")}>Nova amostra</button>
        <button onclick={() => abrir({...PADRAO, k: 12}, "Evento raro da amostra padrão, com k = 12.")}>Evento raro</button>
        <button onclick={() => abrir(PADRAO, "Cenário padrão restaurado.")}>Restaurar cenário</button>
      </div>
    </div>
    <div class="resultados">
      <div class="stats" aria-live="polite">
        <div>
          <span>Referência exata p</span><b id="exactMetric">{percentual(res.p)}</b>
          {#if fixo}<small>Fixo {percentual(fixo.resultados.p)}</small>{/if}
        </div>
        <div>
          <span>Monte Carlo</span><b id="mcMetric">{percentual(res.frequencia, 2)}</b>
          {#if fixo}<small>Fixo {percentual(fixo.resultados.frequencia, 2)}</small>{/if}
        </div>
        <div>
          <span>Inclinada exata q</span><b class="accent" id="inclinedMetric">{percentual(res.q)}</b>
          {#if fixo}<small>Fixo {percentual(fixo.resultados.q)}</small>{/if}
        </div>
      </div>
      <p class="balanco"><strong>{numero(res.acertos, 0)} acertos</strong> em {numero(c.N, 0)} trajetórias · erro absoluto <span id="errMetric">{erroAbsoluto(res.p, res.frequencia)} p.p.</span></p>
      {#if res.acertos === 0 && res.p > 0}
        <p class="aviso">Nenhuma ocorrência nesta amostra. A probabilidade exata continua positiva.</p>
      {/if}
      <div class="seletor-grafico interativo">
        <div class="alternador">
          <button aria-pressed={!histograma} onclick={() => histograma = false}>Rede de estados</button>
          <button aria-pressed={histograma} onclick={() => mostrarDistribuicao(false)}>Distribuição final</button>
        </div>
        <button class="ampliar" aria-pressed={histograma && ampliar}
          onclick={() => mostrarDistribuicao(!(histograma && ampliar))}>
          {histograma && ampliar ? "Mostrar todos" : "Ampliar setor"}
        </button>
      </div>
      {#if histograma}
        <Histograma exata={linhas[c.T]} {contagens} N={c.N} k={c.k} lambda={c.lambda} {ampliar} />
      {:else}
        <Rede {linhas} r={c.r} k={c.k} />
      {/if}
    </div>
  </div>

  <p class:oculto={agente} class="mini-note explicacao">
    Partindo de zero, o estado sobe uma unidade com probabilidade r ou permanece. O setor reúne as trajetórias que terminam em S<sub>T</sub> ≥ k.
    A amostra de referência usa Mulberry32. Mudar k reclassifica os mesmos caminhos. Mudar λ altera apenas a medida inclinada, a partir de p exata.
    {c.lambda === 0 ? "Com λ = 0, q = p." : "A inclinação é imposta por definição."} Não há validação empírica de intenção externa.
  </p>

  {#if agente}
    <div class="interativo">
      <textarea aria-label="Ficha Markdown" readonly rows="13" value={ficha(registro)}></textarea>
      <button class="primary" onclick={() => copiar(ficha(registro), "Ficha Markdown copiada.")}>Copiar Markdown</button>
    </div>
  {/if}
  <div class="acoes interativo arquivos">
    <button onclick={compartilhar}>Copiar link</button>
    <button onclick={exportar}>Exportar JSON</button>
    <button onclick={() => arquivo.click()}>Abrir JSON</button>
    <input hidden type="file" accept=".json,application/json" aria-label="Registro JSON" bind:this={arquivo} onchange={importar}>
  </div>
  {#if link}
    <input class="link interativo" aria-label="Link do cenário" readonly value={link} onclick={e => e.currentTarget.select()}>
  {/if}
  <p class="retorno interativo" role="status">{mensagem}</p>
  {#if fixo}
    <p class="mini-note">Cenário fixado. Altere os controles ou abra outro JSON para comparar.</p>
    <Comparacao {fixo} atual={registro} />
  {/if}
  <div class="acoes interativo">
    <a class="proximo" href="#mudanca-de-medida">← Fórmula da inclinação</a>
    <a class="proximo" href="#experimentos">Execuções registradas →</a>
  </div>
</div>
