---
id: prototipo
tipo: experimento
titulo: Protótipo reproduzível
resumo: Critérios de sucesso para a simulação sintética.
status: plano de simulação
intuicao: Em um mundo sintético conhecemos as regras. Podemos conferir se o programa recupera os valores esperados antes de considerar dados reais.
esquema:
  - passo: Definir as regras
    detalhe: Escolha um modelo pequeno em que seja possível calcular o resultado à mão.
  - passo: Simular
    detalhe: Registre parâmetros, algoritmo e semente para repetir a execução.
  - passo: Conferir com o exato
    detalhe: Avalie a diferença considerando o erro amostral. Uma única simulação não basta para mostrar convergência.
relacoes:
  - alvo: monte-carlo
    tipo: aplica
    motivo: A estimativa por amostragem pode ser confrontada com uma probabilidade calculada exatamente.
  - alvo: mundo-probabilistico
    tipo: deriva
    motivo: O protótipo implementa uma versão discreta e limitada da arquitetura proposta.
capitulo: arquitetura
ordem: 3
---

<h3 id="mvp-reproduzível">5.3. MVP reproduzível</h3>

- Universo de Markov finito, com estados, ações e transições discretas; cálculo exato por enumeração ou programação dinâmica como referência.
- Simulação com NumPy/JAX, sementes registradas, trajetórias independentes e testes de normalização, suporte e convergência.
- Painel de exploração de setores, distribuição de futuros, intervalo de incerteza e sensibilidade a $\lambda$; comparar políticas distintas com $\lambda = 0$.
- Critério de sucesso: recuperar probabilidades analíticas dentro do erro amostral, reproduzir o caso nulo e detectar valores sintéticos de $\lambda$ injetados em dados de teste.

A IA pode aprender $K$ e gerar cenários em sistemas complexos. Sua utilidade depende de calibração e validação fora da amostra; previsões plausíveis de um modelo generativo não constituem evidência de realidades alternativas.
