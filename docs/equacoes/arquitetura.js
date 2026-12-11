const equacoesArquitetura = {
  monteCarlo: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mover><mi>p</mi><mo accent="true">̂</mo></mover>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo>
        <mfrac><mn>1</mn><mi>N</mi></mfrac>
        <munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover>
        <msub><mn>𝟏</mn><mi>A</mi></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><msub><mi>ω</mi><mi>j</mi></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>,</mo>
      </mrow>
      <annotation encoding="application/x-tex">\widehat{p}(A) = \frac{1}{N}\sum_{j = 1}^{N}\mathbf{1}_{A}\left( \omega_{j} \right),</annotation>
    </semantics>
  </math>
</p>
`,

  reponderacao: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <msub><mover><mi>q</mi><mo accent="true">̂</mo></mover><mi>λ</mi></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo>
        <mfrac>
          <mrow>
            <munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover>
            <msub><mi>w</mi><mi>j</mi></msub><msub><mn>𝟏</mn><mi>A</mi></msub>
            <mrow>
              <mo form="prefix" stretchy="true">(</mo><msub><mi>ω</mi><mi>j</mi></msub>
              <mo form="postfix" stretchy="true">)</mo>
            </mrow>
          </mrow>
          <mrow>
            <munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover>
            <msub><mi>w</mi><mi>j</mi></msub>
          </mrow>
        </mfrac>
        <mo>,</mo><mspace width="1.0em"></mspace><mspace width="1.0em"></mspace>
        <msub><mi>w</mi><mi>j</mi></msub><mo>=</mo>
        <msup>
          <mi>e</mi>
          <mrow>
            <mi>λ</mi><msub><mi>g</mi><mi>i</mi></msub>
            <mrow>
              <mo form="prefix" stretchy="true">(</mo><msub><mi>ω</mi><mi>j</mi></msub>
              <mo form="postfix" stretchy="true">)</mo>
            </mrow>
          </mrow>
        </msup><mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">{\widehat{q}}_{\lambda}(A) = \frac{\sum_{j = 1}^{N}w_{j}\mathbf{1}_{A}\left( \omega_{j} \right)}{\sum_{j = 1}^{N}w_{j}},\quad\quad w_{j} = e^{\lambda g_{i}\left( \omega_{j} \right)}.</annotation>
    </semantics>
  </math>
</p>
`,
};
