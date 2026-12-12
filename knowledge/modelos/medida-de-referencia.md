---
id: medida-de-referencia
tipo: modelo
titulo: Medida de referência
resumo: Dinâmica de Markov, política e probabilidade de uma trajetória.
status: definição
intuicao: Dois caminhos podem ter o mesmo número de passos e probabilidades diferentes. A medida de referência leva em conta o ponto de partida e a chance de cada ação e transição ao longo do caminho.
relacoes: [trajetorias, bibliografia]
capitulo: modelo
ordem: 2
---

<h3 id="medida-de-probabilidade">2.2. Medida de probabilidade</h3>

$$
\left( \Omega_{T},\mathcal{F},\mathbb{P}_{0} \right),\quad\quad\mathbb{P}_{0}\left( \Omega_{T} \right) = 1.
$$

$\mathcal{F}$ é uma σ-álgebra de eventos; $\mathbb{P}_0$ é a medida de referência. Não se assume uma distribuição uniforme: a cardinalidade do espaço não determina seus pesos, e uma distribuição uniforme sobre um conjunto infinito enumerável não existe.

Considere um agente com observação $o_t$, ação $a_t$ e política $\pi$. Em um modelo de Markov, a dinâmica é dada por um núcleo de transição $K$; para estados e ações discretos e plenamente observáveis:

$$
\mathbb{P}_{0}^{\pi}(\omega) = \rho_{0}\left( s_{0} \right)\prod_{t = 0}^{T - 1}{\sum_{a}^{}\pi}\left( a \mid s_{t} \right)K\left( s_{t + 1} \mid s_{t},a \right).
$$

$\rho_0$ é a distribuição inicial. Em ambientes parcialmente observáveis, a política depende do histórico de observações, e a probabilidade marginaliza estados latentes e ações <sup class="cite">[<a href="#ref-3">3</a>]</sup>.
