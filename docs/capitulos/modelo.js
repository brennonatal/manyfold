capitulo("modelo", "Modelo matemático", String.raw`
<h2>2. Modelo matemático de referência</h2>

<h3 id="espaço-de-estados-e-trajetórias">2.1. Espaço de estados e trajetórias</h3>
<p>
  Seja <math display="inline"><mi>𝒮</mi></math> um espaço mensurável de estados físicos e
  informacionais relevantes. Para um horizonte discreto e finito
  <math display="inline"><mi>T</mi></math>, uma variante é uma trajetória completa;
  <math display="inline"><msub><mi>Ω</mi><mi>T</mi></msub></math> é o conjunto das
  trajetórias admissíveis:
</p>
${equacoesModelo.trajetorias}
<p>
  Em um modelo fundamental, as restrições de admissibilidade seriam dadas pelas leis
  físicas. No protótipo, elas são definidas explicitamente pelo simulador. Para horizontes
  infinitos, seria necessário especificar uma medida consistente sobre o espaço de
  trajetórias infinitas.
</p>

<h3 id="medida-de-probabilidade">2.2. Medida de probabilidade</h3>
${equacoesModelo.probabilidade}
<p>
  <math display="inline"><mi>ℱ</mi></math> é uma σ-álgebra de eventos;
  <math display="inline"><msub><mi>ℙ</mi><mn>0</mn></msub></math> é a medida de referência.
  Não se assume uma distribuição uniforme: a cardinalidade do espaço não determina seus
  pesos, e uma distribuição uniforme sobre um conjunto infinito enumerável não existe.
</p>
<p>
  Considere um agente com observação
  <math display="inline"><msub><mi>o</mi><mi>t</mi></msub></math>, ação
  <math display="inline"><msub><mi>a</mi><mi>t</mi></msub></math> e política
  <math display="inline"><mi>π</mi></math>. Em um modelo de Markov, a dinâmica é dada por
  um núcleo de transição <math display="inline"><mi>K</mi></math>; para estados e ações
  discretos e plenamente observáveis:
</p>
${equacoesModelo.dinamica}
<p>
  <math display="inline"><msub><mi>ρ</mi><mn>0</mn></msub></math> é a distribuição inicial.
  Em ambientes parcialmente observáveis, a política depende do histórico de observações, e
  a probabilidade marginaliza estados latentes e ações
  <sup class="cite">[<a href="#ref-3">3</a>]</sup>.
</p>

<h3 id="setores-linhas-da-vida-e-previsões">2.3. Setores, linhas da vida e previsões</h3>
<p>
  Um setor <math display="inline"><mi>A</mi><mo>∈</mo><mi>ℱ</mi></math> é um conjunto de
  trajetórias que satisfazem um critério mensurável, definido previamente; por exemplo,
  atingir um estado-alvo até o horizonte <math display="inline"><mi>T</mi></math>. Uma
  linha da vida é a trajetória realizada pelo observador no modelo.
</p>
${equacoesModelo.previsao}
<p>
  onde <math display="inline"><msub><mi>h</mi><mi>t</mi></msub></math> representa a
  informação observada até <math display="inline"><mi>t</mi></math>. O modelo estima
  probabilidades condicionais a essa informação, e não frequências diretamente observadas
  em outros universos.
</p>
`);
