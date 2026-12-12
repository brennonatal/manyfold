---
id: setor-binomial
tipo: experimento
titulo: Trajetórias e setores
resumo: Duas leituras da mesma amostra, inclusive um evento raro.
status: simulação sintética
relacoes: [trajetorias, setores, monte-carlo, mudanca-de-medida]
capitulo: experimentos
ordem: 1
historico:
  - data: "2026-12-11"
    titulo: Dois setores reproduzidos na mesma amostra
    resumo: O setor mais raro teve zero acertos, embora sua probabilidade exata seja positiva. O ensaio verifica a simulação.
---

### Uma amostra, dois setores

Partimos de $S_0=0$. Em cada passo independente somamos 1 com probabilidade $r$ ou 0 com probabilidade $1-r$. A referência para o setor final é a cauda binomial

$$
p = \mathbb{P}_0(S_T\ge k) = \sum_{s=k}^T \binom{T}{s} r^s (1-r)^{T-s}.
$$

Fixamos a semente e contamos quantas trajetórias terminam no setor. Ao exigir doze subidas em doze passos, nenhum caminho da amostra satisfaz o critério. Ainda assim, $p=r^{12}>0$. A [inclinação binária](#mudanca-de-medida) usa $p$ exata, mesmo nesse caso. O valor de $q$ resulta da escolha de $\lambda$. Não há observações de intenção neste ensaio.

Para comparar no laboratório, abra o primeiro cenário, fixe-o e mova apenas $k$ para 12.
