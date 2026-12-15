---
id: setores
tipo: conceito
titulo: Setores e previsões
resumo: Eventos definidos antes do resultado e previsão condicional.
status: definição
intuicao: Se a regra for chegar a oito subidas em doze passos, todos os caminhos que terminam com oito ou mais pertencem ao mesmo setor. A ordem das subidas pode variar.
esquema:
  - passo: Fixar o critério
    detalhe: Escolha o limiar k = 8 antes de observar o resultado.
  - passo: Classificar caminhos
    detalhe: No passo 12, um caminho com sete subidas fica fora. Com oito, entra.
  - passo: Somar os pesos
    detalhe: Na referência binomial, some as probabilidades dos estados finais de 8 a 12.
relacoes:
  - alvo: medida-de-referencia
    tipo: depende
    motivo: A probabilidade do setor soma os pesos dos caminhos que satisfazem seu critério.
  - alvo: monte-carlo
    tipo: motiva
    motivo: Quando enumerar caminhos é caro, a frequência na amostra estima a probabilidade do setor.
capitulo: modelo
ordem: 3
---

<h3 id="setores-linhas-da-vida-e-previsões">2.3. Setores, linhas da vida e previsões</h3>

Um setor $A \in \mathcal{F}$ é um conjunto de trajetórias que satisfazem um critério mensurável, definido previamente; por exemplo, atingir um estado-alvo até o horizonte $T$. Uma linha da vida é a trajetória realizada pelo observador no modelo.

$$
p_{t}(A;\pi) = \mathbb{P}_{0}^{\pi}\left( A \mid h_{t} \right),
$$

onde $h_t$ representa a informação observada até $t$. O modelo estima probabilidades condicionais a essa informação, e não frequências diretamente observadas em outros universos.
