const equacoesIntencao = {
  mudancaDeMedida: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mfrac>
          <mrow><mi>d</mi><msub><mi>ℙ</mi><mrow><mi>λ</mi><mo>,</mo><mi>i</mi></mrow></msub></mrow>
          <mrow><mi>d</mi><msub><mi>ℙ</mi><mn>0</mn></msub></mrow>
        </mfrac>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>ω</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo>
        <mfrac>
          <mrow>
            <mo>exp</mo><mo form="prefix" stretchy="false">{</mo><mi>λ</mi>
            <msub><mi>g</mi><mi>i</mi></msub>
            <mrow>
              <mo form="prefix" stretchy="true">(</mo><mi>ω</mi><mo form="postfix" stretchy="true">)</mo>
            </mrow>
            <mo form="postfix" stretchy="false">}</mo>
          </mrow>
          <mrow>
            <mi>Z</mi>
            <mrow>
              <mo form="prefix" stretchy="true">(</mo><mi>λ</mi><mo>,</mo><mi>i</mi>
              <mo form="postfix" stretchy="true">)</mo>
            </mrow>
          </mrow>
        </mfrac>
        <mo>,</mo>
      </mrow>
      <annotation encoding="application/x-tex">\frac{d\mathbb{P}_{\lambda,i}}{d\mathbb{P}_{0}}(\omega) = \frac{\exp\{\lambda g_{i}(\omega)\}}{Z(\lambda,i)},</annotation>
    </semantics>
  </math>
</p>
`,

  normalizacao: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mi>Z</mi>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>λ</mi><mo>,</mo><mi>i</mi>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo><msub><mi>𝔼</mi><mn>0</mn></msub>
        <mrow>
          <mo form="prefix" stretchy="true">[</mo><mo>exp</mo><mo form="prefix" stretchy="false">{</mo>
          <mi>λ</mi><msub><mi>g</mi><mi>i</mi></msub>
          <mrow>
            <mo form="prefix" stretchy="true">(</mo><mi>ω</mi><mo form="postfix" stretchy="true">)</mo>
          </mrow>
          <mo form="postfix" stretchy="false">}</mo><mo form="postfix" stretchy="true">]</mo>
        </mrow>
        <mo>,</mo><mspace width="1.0em"></mspace><mspace width="1.0em"></mspace><mn>0</mn><mo>&lt;</mo>
        <mi>Z</mi><mo>&lt;</mo><mi>∞</mi><mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">Z(\lambda,i) = \mathbb{E}_{0}\left\lbrack \exp\{\lambda g_{i}(\omega)\} \right\rbrack,\quad\quad 0 &lt; Z &lt; \infty.</annotation>
    </semantics>
  </math>
</p>
`,

  probabilidade: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <msub><mi>ℙ</mi><mrow><mi>λ</mi><mo>,</mo><mi>i</mi></mrow></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo>
        <mfrac>
          <mrow>
            <msub><mi>𝔼</mi><mn>0</mn></msub>
            <mrow>
              <mo form="prefix" stretchy="true">[</mo><msub><mn>𝟏</mn><mi>A</mi></msub><mo>exp</mo>
              <mo form="prefix" stretchy="false">{</mo><mi>λ</mi><msub><mi>g</mi><mi>i</mi></msub>
              <mo form="postfix" stretchy="false">}</mo><mo form="postfix" stretchy="true">]</mo>
            </mrow>
          </mrow>
          <mrow>
            <msub><mi>𝔼</mi><mn>0</mn></msub>
            <mrow>
              <mo form="prefix" stretchy="true">[</mo><mo>exp</mo><mo form="prefix" stretchy="false">{</mo>
              <mi>λ</mi><msub><mi>g</mi><mi>i</mi></msub><mo form="postfix" stretchy="false">}</mo>
              <mo form="postfix" stretchy="true">]</mo>
            </mrow>
          </mrow>
        </mfrac>
        <mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">\mathbb{P}_{\lambda,i}(A) = \frac{\mathbb{E}_{0}\left\lbrack \mathbf{1}_{A}\exp\{\lambda g_{i}\} \right\rbrack}{\mathbb{E}_{0}\left\lbrack \exp\{\lambda g_{i}\} \right\rbrack}.</annotation>
    </semantics>
  </math>
</p>
`,

  casoBinario: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mi>q</mi><mo>=</mo><msub><mi>ℙ</mi><mrow><mi>λ</mi><mo>,</mo><mi>i</mi></mrow></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo>
        <mfrac>
          <mrow><mi>p</mi><msup><mi>e</mi><mi>λ</mi></msup></mrow>
          <mrow><mn>1</mn><mo>−</mo><mi>p</mi><mo>+</mo><mi>p</mi><msup><mi>e</mi><mi>λ</mi></msup></mrow>
        </mfrac>
        <mo>,</mo><mspace width="1.0em"></mspace><mspace width="1.0em"></mspace><mi>l</mi><mi>o</mi>
        <mi>g</mi><mi>i</mi><mi>t</mi>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>q</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo><mi>l</mi><mi>o</mi><mi>g</mi><mi>i</mi><mi>t</mi>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>p</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>+</mo><mi>λ</mi><mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">q = \mathbb{P}_{\lambda,i}(A) = \frac{pe^{\lambda}}{1 - p + pe^{\lambda}},\quad\quad logit(q) = logit(p) + \lambda.</annotation>
    </semantics>
  </math>
</p>
`,
};
