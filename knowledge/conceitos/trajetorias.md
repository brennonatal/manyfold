---
id: trajetorias
tipo: conceito
titulo: Estados e trajetórias
resumo: Histórias admissíveis em horizonte finito.
status: definição
intuicao: Uma trajetória guarda o percurso inteiro. Dois caminhos podem chegar ao mesmo estado final por sequências diferentes de passos.
esquema:
  - passo: Estado inicial
    detalhe: Comece no estado zero e observe dois passos.
  - passo: Sequência de passos
    detalhe: Subir e depois ficar gera o percurso 0 → 1 → 1.
  - passo: Estado final
    detalhe: Ficar e depois subir também leva a 1. O percurso foi 0 → 0 → 1.
relacoes:
  - alvo: medida-de-referencia
    tipo: motiva
    motivo: Depois de identificar os caminhos admissíveis, é preciso atribuir probabilidades a eles.
  - alvo: setores
    tipo: motiva
    motivo: O critério de um setor agrupa diferentes caminhos em um mesmo evento.
capitulo: modelo
ordem: 1
---

<h3 id="espaço-de-estados-e-trajetórias">2.1. Espaço de estados e trajetórias</h3>

Seja $\mathcal{S}$ um espaço mensurável de estados físicos e informacionais relevantes. Para um horizonte discreto e finito $T$, uma variante é uma trajetória completa; $\Omega_T$ é o conjunto das trajetórias admissíveis:

$$
\omega = \left( s_{0},s_{1},\ldots,s_{T} \right),\quad\quad\Omega_{T} \subseteq \mathcal{S}^{T + 1}.
$$

Em um modelo fundamental, as restrições de admissibilidade seriam dadas pelas leis físicas. No protótipo, elas são definidas explicitamente pelo simulador. Para horizontes infinitos, seria necessário especificar uma medida consistente sobre o espaço de trajetórias infinitas.
