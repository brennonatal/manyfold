---
id: amostra-fixa
tipo: decisao
titulo: Manter a amostra fixa
resumo: Isolar o efeito do limiar e da inclinação.
status: adotada no simulador
intuicao: Ao mudar o limiar, volte a contar os acertos nos mesmos caminhos. Sortear outros caminhos ao mesmo tempo misturaria dois efeitos.
esquema:
  - passo: Uma amostra
    detalhe: Fixe T, r, N e semente. Isso mantém as mesmas contagens por estado.
  - passo: Dois limiares
    detalhe: Mude apenas k para contar outros estados como acerto.
  - passo: Comparar acertos
    detalhe: A diferença vem da regra aplicada. Para estudar a variação amostral, mude a semente.
relacoes:
  - alvo: setor-binomial
    tipo: delimita
    motivo: As duas leituras usam as mesmas contagens finais, com limiares diferentes.
  - alvo: monte-carlo
    tipo: aplica
    motivo: A comparação reaproveita as frequências da amostra de referência.
  - alvo: intencao-externa
    tipo: delimita
    motivo: Isolar o efeito de um parâmetro no simulador não testa a hipótese física.
capitulo: diario
ordem: 1
historico:
  - data: "2026-12-11"
    titulo: Amostra fixa na comparação de cenários
    resumo: Mudar o limiar agora reclassifica as trajetórias já sorteadas. Isso permite isolar o efeito de mudar o setor.
---

### 11 de dezembro de 2026 · Uma amostra de referência

**Decisão.** Guardamos as contagens por estado final. Mudar o limiar reclassifica trajetórias já sorteadas. Mudar o coeficiente inclina a probabilidade exata, mantendo a frequência intacta. Assim podemos separar a mudança do evento da mudança da medida.

**Avanço.** Reproduzimos os [dois setores](#setor-binomial) com o gerador do caderno original. O caso de zero acertos motivou a exibição de mais casas decimais para eventos raros.

**Questão aberta.** Com o mesmo orçamento de sorteios, quanto a amostragem por importância reduziria o erro na cauda? Falta medir a dispersão entre sementes e o tamanho efetivo da amostra. Essa comparação trata da precisão numérica. A [hipótese de intenção externa](#intencao-externa) continua sem validação empírica.
