---
id: monte-carlo
intuicao: Sorteamos caminhos e contamos quantos terminam no setor. Se o setor for muito raro, mesmo uma amostra grande pode passar inteira sem um único acerto.
implementacao: [core/modelo.ts, core/registro.ts, tests/modelo.test.ts, tests/registro.test.ts, core/sensibilidade.ts, tests/sensibilidade.test.ts]
tipo: modelo
titulo: Monte Carlo
resumo: Frequência de referência e estimativa por reponderação.
status: estimadores
esquema:
  - passo: Sortear N caminhos
    detalhe: O exemplo usa 5.000 trajetórias de doze passos e a semente 2026.
  - passo: Contar acertos
    detalhe: Na amostra de referência, 539 chegam a pelo menos oito subidas.
  - passo: Estimar frequência
    detalhe: Divida 539 por 5.000. A estimativa de 10,78% pode diferir da probabilidade exata de 11,174%.
relacoes:
  - alvo: setores
    tipo: depende
    motivo: O indicador do setor decide qual caminho contribui para a contagem.
  - alvo: mudanca-de-medida
    tipo: aplica
    motivo: O estimador reponderado usa pesos de inclinação. O laboratório binário calcula q separadamente com p exata.
capitulo: arquitetura
ordem: 2
---

<h3 id="estimação-por-monte-carlo">5.2. Estimação por Monte Carlo</h3>

Para $N$ trajetórias amostradas de $\mathbb{P}_0$ a partir do estado atual, a estimativa de referência e a estimativa por reponderação são:

$$
\widehat{p}(A) = \frac{1}{N}\sum_{j = 1}^{N}\mathbf{1}_{A}\left( \omega_{j} \right),
$$

$$
{\widehat{q}}_{\lambda}(A) = \frac{\sum_{j = 1}^{N}w_{j}\mathbf{1}_{A}\left( \omega_{j} \right)}{\sum_{j = 1}^{N}w_{j}},\quad\quad w_{j} = e^{\lambda g_{i}\left( \omega_{j} \right)}.
$$

A primeira é uma estimativa de Monte Carlo; a segunda é uma estimativa autonormalizada, consistente sob condições de integrabilidade. Pesos concentrados exigem diagnóstico do tamanho efetivo da amostra e, para eventos raros, métodos de amostragem especializados.
