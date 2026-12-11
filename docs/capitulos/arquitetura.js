capitulo("arquitetura", "Arquitetura computacional", String.raw`
<h2>5. Arquitetura computacional</h2>

<h3 id="modelo-de-mundo-probabilístico">5.1. Modelo de mundo probabilístico</h3>
<p>
  O protótipo deve começar com um universo sintético pequeno, de dinâmica explícita e
  probabilidades conhecidas. A arquitetura evolui de um modelo enumerável para um simulador
  estocástico e, por fim, um <em>world model</em> aprendido a partir de observações.
</p>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th scope="col"><strong>Componente</strong></th>
        <th scope="col"><strong>Responsabilidade</strong></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>State &amp; Dynamics</td>
        <td>Definir estados, leis de transição, ruído e restrições</td>
      </tr>
      <tr>
        <td>Observer &amp; Policy</td>
        <td>Representar observações, crenças e ações do agente</td>
      </tr>
      <tr>
        <td>Variant Generator</td>
        <td>Enumerar ou amostrar trajetórias condicionais ao histórico</td>
      </tr>
      <tr>
        <td>Sector Evaluator</td>
        <td>Avaliar eventos e funções de alinhamento pré-definidas</td>
      </tr>
      <tr>
        <td>Measure Engine</td>
        <td>Calcular pesos de referência e pesos sob λ</td>
      </tr>
      <tr>
        <td>Inference &amp; Validation</td>
        <td>Estimar parâmetros, incerteza e calibração fora da amostra</td>
      </tr>
    </tbody>
  </table>
</div>

${fluxoArquitetura}

<h3 id="estimação-por-monte-carlo">5.2. Estimação por Monte Carlo</h3>
<p>
  Para <math display="inline"><mi>N</mi></math> trajetórias amostradas de
  <math display="inline"><msub><mi>ℙ</mi><mn>0</mn></msub></math> a partir do estado atual,
  a estimativa de referência e a estimativa por reponderação são:
</p>
${equacoesArquitetura.monteCarlo}
${equacoesArquitetura.reponderacao}
<p>
  A primeira é uma estimativa de Monte Carlo; a segunda é uma estimativa autonormalizada,
  consistente sob condições de integrabilidade. Pesos concentrados exigem diagnóstico do
  tamanho efetivo da amostra e, para eventos raros, métodos de amostragem especializados.
</p>

${laboratorioMonteCarlo}

<h3 id="mvp-reproduzível">5.3. MVP reproduzível</h3>
<ul>
  <li>
    Universo de Markov finito, com estados, ações e transições discretas; cálculo exato por
    enumeração ou programação dinâmica como referência.
  </li>
  <li>
    Simulação com NumPy/JAX, sementes registradas, trajetórias independentes e testes de
    normalização, suporte e convergência.
  </li>
  <li>
    Painel de exploração de setores, distribuição de futuros, intervalo de incerteza e
    sensibilidade a <math display="inline"><mi>λ</mi></math>; comparar políticas distintas
    com <math display="inline"><mi>λ</mi><mo>=</mo><mn>0</mn></math>.
  </li>
  <li>
    Critério de sucesso: recuperar probabilidades analíticas dentro do erro amostral,
    reproduzir o caso nulo e detectar valores sintéticos de
    <math display="inline"><mi>λ</mi></math> injetados em dados de teste.
  </li>
</ul>
<p>
  A IA pode aprender <math display="inline"><mi>K</mi></math> e gerar cenários em sistemas
  complexos. Sua utilidade depende de calibração e validação fora da amostra; previsões
  plausíveis de um modelo generativo não constituem evidência de realidades alternativas.
</p>
`);
