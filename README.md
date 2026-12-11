# Espaço das variantes

Como calcular a probabilidade de alcançar um estado futuro quando há muitos caminhos possíveis? Inspirado em *Reality Transurfing*, de Vadim Zeland, o projeto representa cada caminho como uma trajetória e chama de **setor** o conjunto de trajetórias que satisfazem um critério.

**Proposta de pesquisa · v0.1 · dezembro de 2026.** A investigação separa os efeitos das decisões do observador de uma possível influência da intenção sobre eventos isolados. Essa segunda hipótese ainda não tem validação empírica. Os laboratórios demonstram o comportamento do modelo com dados sintéticos.

## Explorar a documentação

Abra [docs/index.html](docs/index.html) no navegador com a pasta `docs/` completa. A página funciona offline com JavaScript habilitado, sem instalação ou servidor. O sumário leva ao modelo matemático, às hipóteses, à arquitetura proposta, ao protocolo experimental e às referências.

| Laboratório | O que experimentar |
| --- | --- |
| [Mudança de medida](docs/index.html#laboratorio-medida) | Com a probabilidade de referência em 10%, mude λ de 0,8 para 0. A probabilidade calculada volta de 19,8% para 10%. |
| [Monte Carlo](docs/index.html#laboratorio-monte-carlo) | Compare a probabilidade exata com a frequência simulada. Use **Nova amostra** para mudar a semente sem alterar a distribuição de referência. |

## Manter a documentação

Para editar um capítulo, abra diretamente o arquivo com o nome da seção em [docs/capitulos/](docs/capitulos/). Por exemplo, o texto do modelo fica em [modelo.js](docs/capitulos/modelo.js) e suas equações em [equacoes/modelo.js](docs/equacoes/modelo.js).

| O que mudar | Onde editar em `docs/` |
| --- | --- |
| Capa, estrutura e ordem de leitura | `index.html` |
| Texto, tabelas e títulos do sumário | `capitulos/<seção>.js` |
| Equações em bloco, com MathML e anotação TeX | `equacoes/<seção>.js` |
| Diagramas e ilustração da capa | `figuras/` e `img/trajetorias.svg` |
| Controles e legendas | `laboratorios/medida.js` e `laboratorios/monte-carlo.js` |
| Cálculos e gráficos interativos | `js/medida.js`, `js/monte-carlo.js` e `js/graficos.js` |
| Montagem do sumário e navegação | `js/caderno.js` e `js/navegacao.js` |
| Estilos e impressão | `css/layout.css`, `css/content.css`, `css/labs.css` e `css/print.css` |

Os arquivos de conteúdo usam HTML dentro de `String.raw` para abrir direto do disco e preservar as barras do TeX. Cada chamada a `capitulo` cria a seção e o link no sumário. O primeiro argumento define o ID do link direto e o segundo define o rótulo.

Para adicionar um capítulo, siga [problema.js](docs/capitulos/problema.js) e inclua seu script com `defer` em [index.html](docs/index.html) na posição de leitura desejada. Carregue as fórmulas, figuras e laboratórios antes do capítulo que os utiliza. Recarregue a página e confira o link no sumário.
