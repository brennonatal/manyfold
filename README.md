# Manyfold

O Manyfold reúne o material da pesquisa em uma interface de leitura e exploração. A primeira investigação é **Espaço das variantes**. O trabalho com agentes acontece no Codex ou no Claude Code. O site lê os arquivos do projeto ao gerar a edição e funciona offline.

Como calcular a probabilidade de alcançar um estado futuro quando há muitos caminhos possíveis? Inspirado em *Reality Transurfing*, de Vadim Zeland, o Manyfold representa cada caminho como uma trajetória e chama de **setor** o conjunto de trajetórias que satisfazem um critério.

**Proposta de pesquisa · v0.1 · dezembro de 2026.** A intenção externa é uma hipótese sem validação empírica. Os laboratórios usam exemplos analíticos e simulações sintéticas. Escolher λ impõe uma mudança de medida por definição.

Para ler diretamente no checkout, abra o [mapa de assuntos](knowledge/INDEX.md), o [estado da investigação](knowledge/STATE.md) ou o [guia por tarefa](AGENTS.md).

## Acompanhar a pesquisa

| Área | Como usar |
| --- | --- |
| [Visão geral](http://127.0.0.1:4321/) | Confira a fase, os marcos recentes, o gráfico de uma execução, as perguntas em aberto e o próximo passo. Passe o mouse ou use Tab nas barras para ver as contagens. |
| [Conhecimento](http://127.0.0.1:4321/#top) | Leia o caderno. Abra **Ver contexto** para percorrer o esquema em três etapas e consultar as conexões, a implementação e os testes disponíveis. Em [Hipóteses](http://127.0.0.1:4321/#alternativas), compare as previsões de H₀, H₁ e H₂ e seus limites. |
| [Atlas](http://127.0.0.1:4321/#atlas) | Filtre por assunto ou relação. Leia cada verbo a partir da nota central. Use o botão **i** para consultar a justificativa e a nota de origem, inclusive nas ligações recíprocas. O sentido da seta não implica causalidade nem comprovação. |
| [Laboratório](http://127.0.0.1:4321/#laboratorio-monte-carlo) | Fixe vários cenários, aplique ou remova cada um e explore a sensibilidade ao limiar k e à inclinação λ. |
| [Experimentos](http://127.0.0.1:4321/#experimentos) | Compare séries com um parâmetro variável nas escalas linear e logarítmica. Confira a incerteza e reproduza cada execução no laboratório. |
| [Biblioteca](http://127.0.0.1:4321/#biblioteca) | Filtre por autor, título ou tipo de fonte e siga os links para os trechos que a citam. |
| [Linha do tempo](http://127.0.0.1:4321/#diario) | Percorra os marcos e o diário. Filtre as [contribuições](http://127.0.0.1:4321/#contribuicoes) por agente e [compare versões de uma nota](http://127.0.0.1:4321/#versoes). |

**Busca global.** Use ⌘ K ou Ctrl K, digite com ou sem acentos e use as setas, Enter e Esc.

**Desde sua última visita.** Ao abrir a visão geral, o navegador salva localmente uma lista de IDs, títulos e assinaturas do estado, das notas com os arquivos de implementação associados e das execuções. Em uma edição diferente, a seção lista inclusões, alterações e remoções. A primeira visita estabelece a referência. A comparação depende do armazenamento local do navegador, do endereço e do caminho. Pode estar indisponível em `file://`. O histórico editorial permanece disponível mesmo sem esse armazenamento.

## Rodar o Manyfold

Use Node.js 22.23.4 ou posterior com npm. Os comandos abaixo partem da raiz.

```sh
cd web
npm ci
npm run dev
```

Abra o endereço que o Astro exibir. Para verificar e gerar a edição estática, em `web/` execute

```sh
npm test
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

A [prévia local](http://127.0.0.1:4321/) serve o conteúdo de `web/dist/`. Para ler **offline**, abra `web/dist/index.html` com a pasta `dist/` completa. Após o build, [web/index.html](web/index.html) também abre o caderno. Nos favoritos locais antigos, troque `docs/` por `web/` e mantenha os parâmetros e a âncora. A edição gerada é local e fica fora do Git.

A mesma edição funciona por HTTP e `file://`. A capa, os nove capítulos, o sumário, as fórmulas, o Atlas e os resultados vêm no HTML. Com JavaScript, os controles, a ficha, a troca de tema e a reprodução funcionam nos dois modos. Se a cópia automática estiver bloqueada, selecione o texto exibido. Um link local depende do caminho no disco ou do endereço do servidor. Para transferir o cenário entre máquinas, prefira o JSON. Só a consulta às fontes externas requer internet.

Cada área mantém uma âncora própria. Trocar de área mantém os controles e a comparação enquanto a página estiver aberta. A impressão em A4 reúne caderno, referências, laboratórios, índice do Atlas, experimentos e linha do tempo. Os elementos de navegação e as listagens duplicadas ficam fora do PDF.

Para testar a edição gerada no Chromium, deixe a prévia ativa e, em outro terminal em `web/`, execute

```sh
npx playwright install chromium
npm run test:browser
```

A suíte testa celular e desktop com e sem JavaScript, tanto no disco quanto em HTTP. A variável `PREVIA` permite informar outro endereço. O build valida o índice, os metadados, as relações, as âncoras, o TeX renderizado, os exemplos numéricos e os registros. A disponibilidade das fontes externas não é requisito para compilar.

## Reproduzir a primeira investigação

1. Abra [Mudança de medida](http://127.0.0.1:4321/#laboratorio-medida). Com p = 10%, passe de λ = 0,8 para λ = 0. O resultado volta de 19,8% a 10%.
2. Em [Trajetórias e setores](http://127.0.0.1:4321/#laboratorio-monte-carlo), alterne entre a rede e a distribuição final. A espessura representa a massa de referência que atravessa cada conexão. **Fixar para comparar** guarda o cenário atual em memória. Depois de mudar os parâmetros, clique em **Adicionar cenário**. As diferenças usam a primeira coluna fixa como referência. Ao remover essa coluna, a seguinte assume seu lugar. Recarregar a página encerra a comparação.
3. Mova k de 8 para 12. A amostra é a mesma. **Ampliar setor** adapta a escala do eixo vertical aos estados selecionados, preservando a probabilidade original de cada um. Em **Distribuição final**, os traços mostram a distribuição inclinada por λ a partir da referência exata. A simulação e a referência permanecem fixas ao mudar λ. **Nova amostra** avança a semente.
4. Em **Sensibilidade**, escolha k ou λ e selecione um ponto com o mouse, toque ou setas do teclado. A tabela acompanha a seleção. A mesma amostra é usada em todos os pontos.
5. Em **Para o agente**, copie a ficha Markdown. **Copiar link** gera uma URL para aquele estado. **Exportar JSON** salva um registro versionado. **Abrir JSON** confere versão, origem, algoritmo e parâmetros, repete a execução e verifica os resultados antes de aplicar o cenário.

Com T = 12, r = 0,45, N = 5.000, Mulberry32, semente 2026 e λ = 0,8, os [registros](knowledge/experimentos/execucoes/) reproduzem os seguintes valores.

| Setor final | Referência exata | Acertos | Frequência | Inclinada exata |
| --- | ---: | ---: | ---: | ---: |
| S₁₂ ≥ 8 | 11,174% | 539 | 10,78% | 21,873% |
| S₁₂ ≥ 12 | 0,006895% | 0 | 0,00% | 0,015344% |

[Experimentos](http://127.0.0.1:4321/#experimentos) mostra o método, o JSON e o link de reprodução. O [Diário](knowledge/decisoes/amostra-fixa.md) explica por que a amostra fica fixa.

Uma série reúne registros que diferem em um parâmetro entre k, λ, semente, T, r e N. A ordem é a do parâmetro, sem inferir datas de realização. Sob a referência com trajetórias independentes, a contagem esperada é Np e a chance de zero acertos é (1 − p)ᴺ. O gráfico logarítmico separa o zero dos valores positivos. A tabela completa continua disponível ao filtrar o gráfico.

## Como ampliar

### Entregas de pesquisa

O ponto de entrada é [STATE.md](knowledge/STATE.md). Seu cabeçalho fornece o ID da proposta, a fase, a pergunta central, os assuntos em foco, as questões abertas e o próximo passo. Em `destaque`, indique o nome de um registro escolhido sem a extensão JSON. O build verifica se os IDs, arquivos e a execução existem.

Cada nota pode incluir uma explicação intuitiva, caminhos de leitura do código em `core/` ou `tests/` e marcos datados. Por exemplo, o trecho abaixo resume a estrutura usada em [Mudança de medida](knowledge/modelos/mudanca-de-medida.md).

```yaml
intuicao: A inclinação muda o peso relativo dos caminhos que chegam ao setor escolhido.
esquema:
  - passo: Referência p
    detalhe: Comece com 10% no setor.
  - passo: Peso exp(λ)
    detalhe: Aplique o fator ao peso do setor.
  - passo: Medida inclinada q
    detalhe: Divida o peso do setor pela soma dos pesos.
relacoes:
  - alvo: medida-de-referencia
    tipo: deriva
    motivo: A inclinação repondera a distribuição de referência.
implementacao: [core/modelo.ts, tests/modelo.test.ts]
historico:
  - data: "2026-12-11"
    titulo: Solução exata para a mudança de medida
    resumo: O efeito é imposto pelo modelo. Com λ igual a zero, recuperamos a referência.
```

Acrescente um marco quando houver um avanço, uma revisão ou uma decisão que valha registrar. Preserve o histórico anterior. Explique o que mudou, como verificar e o que continua incerto. Só os arquivos listados em `implementacao` aparecem integralmente na página. Para acompanhar edições em desenvolvimento, use `npm run dev`. A prévia estática e a cópia offline passam a refletir as alterações depois de `npm run build` e de recarregar a página.

Use apenas relações justificadas no conteúdo. Em [relacoes.ts](web/src/relacoes.ts) ficam os tipos e a leitura nos dois sentidos. Por exemplo, ao declarar que A deriva de B, o Atlas também informa que B dá origem a A. Uma segunda ligação de B para A cabe quando houver uma justificativa própria. Use `contradiz` apenas para uma incompatibilidade documentada.

### Atribuição e versões

A Linha do tempo lê o Git ao gerar a página. Para identificar o agente, inclua no fim da mensagem do commit um campo `Agente: Codex` ou `Agente: Claude Code` em um bloco separado por uma linha em branco. Registre `Revisado-por: Nome` apenas quando a revisão tiver ocorrido. O autor vem do Git. Créditos posteriores, inclusive uma referência ao PR, podem ser registrados em [autoria.yaml](knowledge/autoria.yaml) pela chave SHA completa, com os campos opcionais `agente`, `origem` e `revisadoPor`. Esses campos prevalecem sobre os do commit. A revisão registrada identifica quem revisou a entrega e não certifica a hipótese.

O resumo usa até 80 commits recentes sem merges em `knowledge/`, `core/`, `tests/`, `web/src/`, `web/css/` e `web/scripts/`. As mudanças locais aparecem juntas. Os totais de notas e execuções contam itens distintos da edição atual. As diferenças mostram até oito versões recentes por caminho, com o texto em Markdown separado do contexto. Renomeações, remoções, clones rasos e a ausência de Git podem reduzir o histórico disponível. Os marcos editoriais continuam acessíveis em todos os casos.

**Cópia offline.** O HTML inclui o texto das versões anteriores das notas atuais, os títulos dos commits, seus autores e os créditos. Confira esses dados antes de distribuir a edição. O navegador não consulta o Git, o GitHub nem os agentes.

### Conteúdo e ferramentas

- **Conceito.** Use [setores.md](knowledge/conceitos/setores.md) como exemplo. Crie `knowledge/conceitos/<id>.md` com ID estável igual ao nome do arquivo, tipo, título, resumo, status, relações com alvo, tipo e motivo, capítulo e ordem livre dentro dele. Escreva em Markdown com `$...$` ou `$$` em linhas próprias. Rode `npm run index` em `web/`. O Atlas e o capítulo usam os mesmos metadados. O esquema está em [content.config.ts](web/src/content.config.ts).
- **Laboratório.** Escreva a função pura em `core/` e um teste em `tests/*.test.ts`. Siga [Medida.svelte](web/src/labs/Medida.svelte) para a interface em TypeScript. Em [index.astro](web/src/pages/index.astro), adicione o componente à lista `modelos`, com ID próprio e a unidade de origem. Hidrate-o no script da página. Preserve um resultado inicial legível sem JavaScript. [offline.mjs](web/scripts/offline.mjs) empacota essa mesma entrada para o disco.
- **Resultado.** Exporte um JSON no laboratório, reabra-o e selecione explicitamente o arquivo que merece entrar em `knowledge/experimentos/execucoes/`. Acrescente a interpretação e os limites em Markdown, seguindo [setor-binomial.md](knowledge/experimentos/setor-binomial.md). Use `capitulo: experimentos` e atualize o índice. Registre decisões em `knowledge/decisoes/` com `capitulo: diario`. Ao mudar o algoritmo, revise a versão em [registro.ts](core/registro.ts) e a compatibilidade dos registros existentes.
- **Fonte.** Acrescente uma entrada `.ref` com ID estável `ref-N` e `data-tipo` em [bibliografia.md](knowledge/referencias/bibliografia.md). Cite com `href="#ref-N"`. A Biblioteca extrai a entrada e os links de volta para os capítulos que a citam.

## Referência de migração

Em `abd172b`, a capa escura com trajetórias e o sumário lateral passavam a uma coluna e uma faixa de navegação no celular. Os capítulos eram montados por scripts. A edição original tinha 51 expressões MathML, 11 anotações TeX, duas figuras internas e oito referências. Os nove textos e os links diretos foram preservados. Agora o KaTeX inclui TeX e MathML também nas expressões em linha. A impressão A4 usa o tema claro e mantém os parâmetros e o gráfico selecionado.
