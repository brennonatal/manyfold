capitulo("experimento", "Investigação empírica", String.raw`
<h2>6. Protocolo de investigação empírica</h2>

<h3 id="experimento-controlado">6.1. Experimento controlado</h3>

${desenhoExperimental}
<p>
  A extensão pode ser confrontada com resultados binários produzidos por uma fonte física
  de aleatoriedade, por exemplo, um gerador quântico de números aleatórios (QRNG)
  calibrado. Esse teste investiga uma operacionalização restrita de intenção, não o sistema
  metafísico inteiro.
</p>
<ol type="1">
  <li>
    Registrar previamente hipóteses, desfecho primário, escala de
    <math display="inline"><msub><mi>g</mi><mi>i</mi></msub></math>, critérios de exclusão,
    tamanho de amostra, regra de parada e análise estatística
    <sup class="cite">[<a href="#ref-6">6</a>]</sup>.
  </li>
  <li>
    Sortear, por sessão ou bloco, condição ativa (instrução de intenção) ou controle
    (tarefa neutra equivalente), e alvo binário independente. Fixar o alvo antes da geração
    dos resultados.
  </li>
  <li>
    Isolar a fonte física do participante e impedir acesso aos resultados durante as
    sessões; usar registros imutáveis, controle de vieses do dispositivo e cegamento da
    equipe de análise.
  </li>
  <li>
    Medir a proporção de correspondências entre bit e alvo. Incluir sessões automatizadas
    sem participante, controles negativos e testes de interferência, deriva e dependência
    temporal.
  </li>
  <li>
    Comparar grupos por intenção de tratar, respeitando a randomização; usar análise por
    sessão ou métodos que incorporem a correlação intrassessão. Replicar em outro
    dispositivo e laboratório.
  </li>
</ol>

<h3 id="identificação-e-teste">6.2. Identificação e teste</h3>
<p>
  Sejam <math display="inline"><msub><mi>q</mi><mn>1</mn></msub></math> e
  <math display="inline"><msub><mi>q</mi><mn>0</mn></msub></math> as probabilidades de
  correspondência nas condições ativa e controle. No caso binário, com referência
  calibrada, o parâmetro operacional é
</p>
${equacoesExperimento.parametro}
<p>
  Estimar diferença absoluta, razão de chances e intervalos de confiança. Fixar uma margem
  de equivalência e um efeito mínimo relevante antes do estudo; determinar a amostra por
  análise de poder considerando sessões e dependência dos bits. Um teste não significativo
  não prova ausência de efeito; intervalos estreitos podem excluir efeitos de magnitude
  pré-definida.
</p>

<h3 id="evidências-anteriores">6.3. Evidências anteriores</h3>
<p>
  Uma meta-análise de 380 estudos de intenção sobre geradores aleatórios encontrou um
  efeito agregado muito pequeno e heterogêneo, potencialmente explicável por viés de
  publicação <sup class="cite">[<a href="#ref-7">7</a>]</sup>. Um estudo de 2018 com 12.571
  participantes apresentou evidência bayesiana favorável à hipótese nula
  <sup class="cite">[<a href="#ref-8">8</a>]</sup>. Esses resultados recomendam cautela e
  replicações rigorosas; não estabelecem evidência robusta de intenção externa.
</p>
`);
