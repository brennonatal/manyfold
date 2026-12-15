---
id: mundo-probabilistico
tipo: modelo
titulo: Modelo de mundo
resumo: Componentes e fluxo do modelo probabilístico proposto.
status: proposta
intuicao: Dado um ponto de partida e um conjunto de regras, o modelo gera caminhos possíveis. Para aplicá-lo a um caso real, será preciso comparar suas previsões com observações independentes.
esquema:
  - passo: Regras e política
    detalhe: Defina que ações estão disponíveis e como cada uma afeta o estado seguinte.
  - passo: Gerar trajetórias
    detalhe: Use a dinâmica de referência para simular percursos a partir do estado inicial.
  - passo: Avaliar previsões
    detalhe: No protótipo, compare a estimativa com a solução exata. Dados reais exigiriam validação independente.
relacoes:
  - alvo: medida-de-referencia
    tipo: depende
    motivo: O gerador precisa de uma dinâmica e de uma política para produzir os caminhos de referência.
  - alvo: prototipo
    tipo: motiva
    motivo: Um modelo discreto com probabilidades conhecidas permite verificar o fluxo de cálculo.
capitulo: arquitetura
ordem: 1
---

<h3 id="modelo-de-mundo-probabilístico">5.1. Modelo de mundo probabilístico</h3>

O protótipo deve começar com um universo sintético pequeno, de dinâmica explícita e probabilidades conhecidas. A arquitetura evolui de um modelo enumerável para um simulador estocástico e, por fim, um *world model* aprendido a partir de observações.

<div class="table-wrap">

| Componente | Responsabilidade |
| --- | --- |
| State & Dynamics | Definir estados, leis de transição, ruído e restrições |
| Observer & Policy | Representar observações, crenças e ações do agente |
| Variant Generator | Enumerar ou amostrar trajetórias condicionais ao histórico |
| Sector Evaluator | Avaliar eventos e funções de alinhamento pré-definidas |
| Measure Engine | Calcular pesos de referência e pesos sob λ |
| Inference & Validation | Estimar parâmetros, incerteza e calibração fora da amostra |

</div>

<figure class="figure flow">
  <div class="tag">FIG. 02 / ARQUITETURA DO PROTÓTIPO</div>
  <div class="pipeline">
    <div class="node">
      <span>01</span>
      <strong>State &amp; Dynamics</strong>
      <small>Leis, estado inicial e ruído</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>02</span>
      <strong>Observer &amp; Policy</strong>
      <small>Observação, decisão e ação</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>03</span>
      <strong>Variant Generator</strong>
      <small>Trajetórias admissíveis</small>
    </div>
  </div>
  <div class="flow-turn">↓</div>
  <div class="pipeline second">
    <div class="node">
      <span>04</span>
      <strong>Sector Evaluator</strong>
      <small>Eventos e alinhamento</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>05</span>
      <strong>Measure Engine</strong>
      <small>Referência e reponderação</small>
    </div>
    <div class="connector">→</div>
    <div class="node">
      <span>06</span>
      <strong>Inference &amp; Validation</strong>
      <small>Incerteza e calibração</small>
    </div>
  </div>
  <figcaption>
    O fluxo computa probabilidades condicionais ao modelo. A calibração exige dados
    observados e validação independente.
  </figcaption>
</figure>
