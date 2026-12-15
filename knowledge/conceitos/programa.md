---
id: programa
tipo: conceito
titulo: Programa e limites
resumo: Fases, critérios de avanço e limites epistemológicos.
status: proposta
intuicao: Cada fase tem uma pergunta própria. Reproduzir números conhecidos testa a implementação. Aplicar o modelo ao mundo observado exige dados e verificações adicionais.
esquema:
  - passo: Formalização
    detalhe: Especifique o espaço de trajetórias e a medida de referência.
  - passo: Simulação
    detalhe: Verifique os cálculos em casos sintéticos com resposta conhecida. Esta é a fase atual.
  - passo: Validação em dados
    detalhe: Uma etapa futura exige dados independentes e um protocolo definido antes da análise.
relacoes:
  - alvo: proposta
    tipo: delimita
    motivo: O programa separa a formalização matemática das afirmações que exigem observação.
  - alvo: prototipo
    tipo: propoe
    motivo: A etapa de simulação exige comparar estimativas com uma solução conhecida.
  - alvo: protocolo
    tipo: propoe
    motivo: O estudo controlado pertence a uma fase posterior e ainda depende de pré-registro.
capitulo: roadmap
ordem: 1
---

<div class="roadmap">
  <div>
    <span>01</span>
    <strong>Formalização</strong>
    <small>Consistência</small>
  </div>
  <div>
    <span>02</span>
    <strong>Simulação</strong>
    <small>Validação analítica</small>
  </div>
  <div>
    <span>03</span>
    <strong>Mundo observado</strong>
    <small>Calibração</small>
  </div>
  <div>
    <span>04</span>
    <strong>Experimento</strong>
    <small>Pré-registro</small>
  </div>
  <div>
    <span>05</span>
    <strong>Replicação</strong>
    <small>Reprodutibilidade</small>
  </div>
</div>

<div class="table-wrap">

| Fase | Entregável | Critério de avanço |
| --- | --- | --- |
| I. Formalização | Espaço de trajetórias, medida e hipóteses | Consistência matemática e caso nulo recuperado |
| II. Simulação | MVP, testes e visualização de setores | Concordância com soluções analíticas |
| III. Mundo observado | Modelo calibrado de um domínio limitado | Desempenho preditivo fora da amostra e comparação com baselines |
| IV. Experimento | Protocolo pré-registrado e coleta controlada | Integridade de dados, precisão adequada e controles válidos |
| V. Replicação | Análise e replicação independente | Efeito residual reproduzível ou limites informativos |

</div>

<h3 id="limites-epistemológicos">Limites epistemológicos</h3>

O espaço de variantes não é diretamente observável; diferentes modelos podem gerar os mesmos dados. Em particular, uma única história observada não determina uma medida única sobre todos os futuros. A inclinação exponencial é uma escolha inicial de parametrização, não uma lei derivada do livro. O efeito de intenção, se encontrado, ainda exigiria explicações alternativas, mecanismos e testes adicionais. Resultados nulos restringem a hipótese operacional e não resolvem a questão metafísica da existência de variantes.

<div class="callout">

**Conclusão.** O projeto é viável como programa de pesquisa em modelagem probabilística, previsão contrafactual e simulação. A possibilidade de modificar a realidade independentemente de mecanismos causais convencionais permanece uma hipótese especulativa. A contribuição científica seria tornar essa hipótese precisa, falsificável e separável de explicações convencionais.

</div>
