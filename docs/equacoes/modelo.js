const equacoesModelo = {
  trajetorias: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mi>ω</mi><mo>=</mo>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><msub><mi>s</mi><mn>0</mn></msub><mo>,</mo>
          <msub><mi>s</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>s</mi><mi>T</mi></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>,</mo><mspace width="1.0em"></mspace><mspace width="1.0em"></mspace>
        <msub><mi>Ω</mi><mi>T</mi></msub><mo>⊆</mo>
        <msup><mi>𝒮</mi><mrow><mi>T</mi><mo>+</mo><mn>1</mn></mrow></msup><mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">\omega = \left( s_{0},s_{1},\ldots,s_{T} \right),\quad\quad\Omega_{T} \subseteq \mathcal{S}^{T + 1}.</annotation>
    </semantics>
  </math>
</p>
`,

  probabilidade: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><msub><mi>Ω</mi><mi>T</mi></msub><mo>,</mo><mi>ℱ</mi>
          <mo>,</mo><msub><mi>ℙ</mi><mn>0</mn></msub><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>,</mo><mspace width="1.0em"></mspace><mspace width="1.0em"></mspace>
        <msub><mi>ℙ</mi><mn>0</mn></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><msub><mi>Ω</mi><mi>T</mi></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo><mn>1</mn><mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">\left( \Omega_{T},\mathcal{F},\mathbb{P}_{0} \right),\quad\quad\mathbb{P}_{0}\left( \Omega_{T} \right) = 1.</annotation>
    </semantics>
  </math>
</p>
`,

  dinamica: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <msubsup><mi>ℙ</mi><mn>0</mn><mi>π</mi></msubsup>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>ω</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo><msub><mi>ρ</mi><mn>0</mn></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><msub><mi>s</mi><mn>0</mn></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <munderover>
          <mo>∏</mo>
          <mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow>
          <mrow><mi>T</mi><mo>−</mo><mn>1</mn></mrow>
        </munderover>
        <mrow><munderover><mo>∑</mo><mi>a</mi><mrow></mrow></munderover><mi>π</mi></mrow>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>a</mi><mo>∣</mo><msub><mi>s</mi><mi>t</mi></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mi>K</mi>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo>
          <msub><mi>s</mi><mrow><mi>t</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>∣</mo>
          <msub><mi>s</mi><mi>t</mi></msub><mo>,</mo><mi>a</mi><mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mi>.</mi>
      </mrow>
      <annotation encoding="application/x-tex">\mathbb{P}_{0}^{\pi}(\omega) = \rho_{0}\left( s_{0} \right)\prod_{t = 0}^{T - 1}{\sum_{a}^{}\pi}\left( a \mid s_{t} \right)K\left( s_{t + 1} \mid s_{t},a \right).</annotation>
    </semantics>
  </math>
</p>
`,

  previsao: String.raw`
<p class="equation">
  <math display="block">
    <semantics>
      <mrow>
        <msub><mi>p</mi><mi>t</mi></msub>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo>;</mo><mi>π</mi>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>=</mo><msubsup><mi>ℙ</mi><mn>0</mn><mi>π</mi></msubsup>
        <mrow>
          <mo form="prefix" stretchy="true">(</mo><mi>A</mi><mo>∣</mo><msub><mi>h</mi><mi>t</mi></msub>
          <mo form="postfix" stretchy="true">)</mo>
        </mrow>
        <mo>,</mo>
      </mrow>
      <annotation encoding="application/x-tex">p_{t}(A;\pi) = \mathbb{P}_{0}^{\pi}\left( A \mid h_{t} \right),</annotation>
    </semantics>
  </math>
</p>
`,
};
