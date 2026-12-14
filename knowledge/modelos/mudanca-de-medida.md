---
id: mudanca-de-medida
tipo: modelo
titulo: Mudança de medida
resumo: Inclinação exponencial e solução exata para um setor binário.
status: resultado analítico
relacoes: [medida-de-referencia, setores, intencao-externa, monte-carlo, bibliografia]
capitulo: intencao
ordem: 1
intuicao: Imagine uma balança. A inclinação muda o peso relativo dos caminhos que chegam ao setor escolhido. Os caminhos continuam os mesmos. O novo peso vem da escolha de λ.
implementacao: [core/modelo.ts, core/inclinacao.ts, tests/modelo.test.ts, tests/inclinacao.test.ts]
historico:
  - data: "2026-12-11"
    titulo: Solução exata para a mudança de medida
    resumo: O modelo binário permite calcular a probabilidade inclinada e recuperar a referência quando λ vale zero. O efeito é imposto pelo modelo.
---

<h3 id="mudança-de-medida">3.1. Mudança de medida</h3>

Defina uma intenção $i$ antes do resultado, uma função de alinhamento mensurável $g_i(\omega)$ e um parâmetro real $\lambda$. Propõe-se a família de medidas inclinadas exponencialmente <sup class="cite">[<a href="#ref-4">4</a>]</sup>, condicionada ao histórico e com política de ação mantida fixa na distribuição de referência:

$$
\frac{d\mathbb{P}_{\lambda,i}}{d\mathbb{P}_{0}}(\omega) = \frac{\exp\{\lambda g_{i}(\omega)\}}{Z(\lambda,i)},
$$

$$
Z(\lambda,i) = \mathbb{E}_{0}\left\lbrack \exp\{\lambda g_{i}(\omega)\} \right\rbrack,\quad\quad 0 < Z < \infty.
$$

Para qualquer setor $A$, sua probabilidade nessa extensão é

$$
\mathbb{P}_{\lambda,i}(A) = \frac{\mathbb{E}_{0}\left\lbrack \mathbf{1}_{A}\exp\{\lambda g_{i}\} \right\rbrack}{\mathbb{E}_{0}\left\lbrack \exp\{\lambda g_{i}\} \right\rbrack}.
$$

- $\lambda = 0$: recupera-se a medida de referência; não há efeito adicional.
- $\lambda > 0$: trajetórias com maior alinhamento recebem maior peso relativo.
- $\lambda < 0$: ocorre o efeito inverso, na escala adotada.

Essa família não cria trajetórias impossíveis sob a referência. A função $g_i$ deve ser fixada previamente: sem sua escala, o valor de $\lambda$ não é identificável separadamente. A inclinação é uma hipótese estatística sobre trajetórias, não um mecanismo físico, nem uma demonstração de retrocausalidade ou de seleção consciente de universos.

<h3 id="caso-binário-setor-alvo">3.2. Caso binário: setor-alvo</h3>

Tomando $g_i = \mathbf{1}_A$ e $p = \mathbb{P}_0(A)$, com $0 < p < 1$, obtém-se:

$$
q = \mathbb{P}_{\lambda,i}(A) = \frac{pe^{\lambda}}{1 - p + pe^{\lambda}},\quad\quad logit(q) = logit(p) + \lambda.
$$

<div class="table-wrap">

| Coeficiente λ | Probabilidade q (p = 10%) | Interpretação no modelo |
| --- | --- | --- |
| −1,0 | 3,9% | Redução hipotética |
| 0,0 | 10,0% | Referência |
| 0,8 | 19,8% | Aumento hipotético |
| 2,0 | 45,1% | Aumento hipotético maior |

</div>

<div class="callout">

**Atenção:** os números são exemplos analíticos, não resultados experimentais. Se $\lambda$ for escolhido pelo pesquisador, o efeito observado na simulação é consequência da própria definição.

</div>
