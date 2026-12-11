---
id: setores
tipo: conceito
titulo: Setores e previsões
resumo: Eventos definidos antes do resultado e previsão condicional.
status: definição
relacoes: [medida-de-referencia, monte-carlo]
capitulo: modelo
ordem: 3
---

<h3 id="setores-linhas-da-vida-e-previsões">2.3. Setores, linhas da vida e previsões</h3>

Um setor $A \in \mathcal{F}$ é um conjunto de trajetórias que satisfazem um critério mensurável, definido previamente; por exemplo, atingir um estado-alvo até o horizonte $T$. Uma linha da vida é a trajetória realizada pelo observador no modelo.

$$
p_{t}(A;\pi) = \mathbb{P}_{0}^{\pi}\left( A \mid h_{t} \right),
$$

onde $h_t$ representa a informação observada até $t$. O modelo estima probabilidades condicionais a essa informação, e não frequências diretamente observadas em outros universos.
