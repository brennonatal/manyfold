---
id: protocolo
tipo: experimento
titulo: Experimento controlado
resumo: Proposta de teste com fonte isolada e análise por sessão.
status: protocolo proposto
intuicao: A proposta compara sessões com instruções diferentes e isola a fonte de resultados. A questão é se sobra algum desvio após controlar os canais conhecidos.
esquema:
  - passo: Pré-registro
    detalhe: Fixe alvo, tamanho da amostra e regra de parada antes da coleta.
  - passo: Sessões aleatórias
    detalhe: O desenho proposto sorteia a condição e o alvo e mantém a fonte isolada.
  - passo: Análise cega
    detalhe: Compare as sessões pelo método definido antes de abrir os rótulos das condições.
relacoes:
  - alvo: intencao-externa
    tipo: discute
    motivo: O desenho proposto permitiria testar uma previsão operacional da hipótese residual.
  - alvo: evidencias
    tipo: deriva
    motivo: Os limites dos resultados anteriores motivam controles contra vieses e a necessidade de replicação.
  - alvo: bibliografia
    tipo: cita
    motivo: A referência de pré-registro orienta a definição antecipada da análise e dos critérios de parada.
capitulo: experimento
ordem: 1
---

<h3 id="experimento-controlado">6.1. Experimento controlado</h3>

<div class="figure">
  <div class="tag">FIG. 03 / DESENHO EXPERIMENTAL</div>
  <div class="experiment">
    <div class="node">
      <span>PRÉ-REGISTRO</span>
      <strong>Hipótese e alvo</strong>
      <small>Desfecho, amostra, análise</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node randomize">
      <strong>Randomização</strong>
      <small>Condição + alvo binário</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="experiment-split">
      <div class="node">
        <span>GRUPO ATIVO</span>
        <strong>Instrução de intenção</strong>
      </div>
      <div class="node">
        <span>GRUPO CONTROLE</span>
        <strong>Tarefa neutra</strong>
      </div>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node">
      <strong>QRNG isolado</strong>
      <small>Resultados inacessíveis durante a sessão</small>
    </div>
    <div class="flow-turn">↓</div>
    <div class="node">
      <span>ANÁLISE CEGA</span>
      <strong>Comparação q₁ vs. q₀</strong>
      <small>Incerteza, vieses e replicação</small>
    </div>
  </div>
</div>

A extensão pode ser confrontada com resultados binários produzidos por uma fonte física de aleatoriedade, por exemplo, um gerador quântico de números aleatórios (QRNG) calibrado. Esse teste investiga uma operacionalização restrita de intenção, não o sistema metafísico inteiro.

1. Registrar previamente hipóteses, desfecho primário, escala de $g_i$, critérios de exclusão, tamanho de amostra, regra de parada e análise estatística <sup class="cite">[<a href="#ref-6">6</a>]</sup>.
2. Sortear, por sessão ou bloco, condição ativa (instrução de intenção) ou controle (tarefa neutra equivalente), e alvo binário independente. Fixar o alvo antes da geração dos resultados.
3. Isolar a fonte física do participante e impedir acesso aos resultados durante as sessões; usar registros imutáveis, controle de vieses do dispositivo e cegamento da equipe de análise.
4. Medir a proporção de correspondências entre bit e alvo. Incluir sessões automatizadas sem participante, controles negativos e testes de interferência, deriva e dependência temporal.
5. Comparar grupos por intenção de tratar, respeitando a randomização; usar análise por sessão ou métodos que incorporem a correlação intrassessão. Replicar em outro dispositivo e laboratório.

<h3 id="identificação-e-teste">6.2. Identificação e teste</h3>

Sejam $q_1$ e $q_0$ as probabilidades de correspondência nas condições ativa e controle. No caso binário, com referência calibrada, o parâmetro operacional é

$$
\lambda = logit\left( q_{1} \right) - logit\left( q_{0} \right).
$$

Estimar diferença absoluta, razão de chances e intervalos de confiança. Fixar uma margem de equivalência e um efeito mínimo relevante antes do estudo; determinar a amostra por análise de poder considerando sessões e dependência dos bits. Um teste não significativo não prova ausência de efeito; intervalos estreitos podem excluir efeitos de magnitude pré-definida.
