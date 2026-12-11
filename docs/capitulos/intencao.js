capitulo("intencao", "Intenção externa", String.raw`
<h2>3. Extensão hipotética: intenção externa</h2>

<h3 id="mudança-de-medida">3.1. Mudança de medida</h3>
<p>
  Defina uma intenção <math display="inline"><mi>i</mi></math> antes do resultado, uma
  função de alinhamento mensurável
  <math display="inline"><msub><mi>g</mi><mi>i</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>ω</mi><mo form="postfix" stretchy="true">)</mo></mrow></math>
  e um parâmetro real <math display="inline"><mi>λ</mi></math>. Propõe-se a família de
  medidas inclinadas exponencialmente <sup class="cite">[<a href="#ref-4">4</a>]</sup>,
  condicionada ao histórico e com política de ação mantida fixa na distribuição de
  referência:
</p>
${equacoesIntencao.mudancaDeMedida}
${equacoesIntencao.normalizacao}
<p>
  Para qualquer setor <math display="inline"><mi>A</mi></math>, sua probabilidade nessa
  extensão é
</p>
${equacoesIntencao.probabilidade}
<ul>
  <li>
    <math display="inline"><mi>λ</mi><mo>=</mo><mn>0</mn></math>: recupera-se a medida de
    referência; não há efeito adicional.
  </li>
  <li>
    <math display="inline"><mi>λ</mi><mo>&gt;</mo><mn>0</mn></math>: trajetórias com maior
    alinhamento recebem maior peso relativo.
  </li>
  <li>
    <math display="inline"><mi>λ</mi><mo>&lt;</mo><mn>0</mn></math>: ocorre o efeito
    inverso, na escala adotada.
  </li>
</ul>
<p>
  Essa família não cria trajetórias impossíveis sob a referência. A função
  <math display="inline"><msub><mi>g</mi><mi>i</mi></msub></math> deve ser fixada
  previamente: sem sua escala, o valor de <math display="inline"><mi>λ</mi></math> não é
  identificável separadamente. A inclinação é uma hipótese estatística sobre trajetórias,
  não um mecanismo físico, nem uma demonstração de retrocausalidade ou de seleção
  consciente de universos.
</p>

<h3 id="caso-binário-setor-alvo">3.2. Caso binário: setor-alvo</h3>
<p>
  Tomando
  <math display="inline"><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><msub><mn>𝟏</mn><mi>A</mi></msub></math>
  e
  <math display="inline"><mi>p</mi><mo>=</mo><msub><mi>ℙ</mi><mn>0</mn></msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo form="postfix" stretchy="true">)</mo></mrow></math>,
  com
  <math display="inline"><mn>0</mn><mo>&lt;</mo><mi>p</mi><mo>&lt;</mo><mn>1</mn></math>,
  obtém-se:
</p>
${equacoesIntencao.casoBinario}
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th scope="col"><strong>Coeficiente λ</strong></th>
        <th scope="col"><strong>Probabilidade q (p = 10%)</strong></th>
        <th scope="col"><strong>Interpretação no modelo</strong></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>−1,0</td>
        <td>3,9%</td>
        <td>Redução hipotética</td>
      </tr>
      <tr>
        <td>0,0</td>
        <td>10,0%</td>
        <td>Referência</td>
      </tr>
      <tr>
        <td>0,8</td>
        <td>19,8%</td>
        <td>Aumento hipotético</td>
      </tr>
      <tr>
        <td>2,0</td>
        <td>45,1%</td>
        <td>Aumento hipotético maior</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="callout">
  <strong>Atenção:</strong> os números são exemplos analíticos, não resultados
  experimentais. Se <math display="inline"><mi>λ</mi></math> for escolhido pelo
  pesquisador, o efeito observado na simulação é consequência da própria definição.
</p>

${laboratorioMedida}
`);
