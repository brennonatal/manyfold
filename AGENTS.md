# Como entrar no Manyfold

Comece por [STATE](knowledge/STATE.md). Escolha uma linha do [índice](knowledge/INDEX.md) e siga só as relações necessárias. Não carregue o HTML gerado nem listas de execuções para entender a teoria.

- **Teoria** · Edite a unidade Markdown em `knowledge/<assunto>/`. Use TeX entre `$` ou em blocos `$$`. Preserve IDs, âncoras publicadas, fontes e ressalvas. O índice é gerado.
- **Mudança de medida** · Siga o percurso no início do índice. A inclinação binária usa a probabilidade exata. Escolher λ impõe o efeito. A influência externa permanece uma hipótese sem validação empírica.
- **Reprodução** · Use a ficha “Para o agente” ou use um registro escolhido em `knowledge/experimentos/execucoes/`. Veja `core/registro.ts` e `tests/registro.test.ts`. Separe resultado analítico, simulação e observação.
- **Interface** · O sumário e a ordem ficam em `web/src/caderno.ts`, a composição em `web/src/pages/index.astro` e as ilhas Svelte em `web/src/labs/`. Mantenha os cálculos em `core/`, sem DOM. Só T, r, N e semente determinam a amostra.
- **Acompanhamento** · O trabalho dos agentes ocorre no Codex ou Claude Code. A interface apresenta os arquivos do repositório. Ao avançar a pesquisa, atualize a nota de origem, o que mudou e seus limites. Use `intuicao` para explicar um modelo, `implementacao` para vincular os arquivos de código e testes que podem aparecer na edição e `historico` para acrescentar marcos datados. Preserve os marcos anteriores. Atualize o cabeçalho de [STATE](knowledge/STATE.md) quando mudar a fase, o foco, a execução em destaque ou as questões abertas. O [README](README.md) traz um exemplo.

Em `web/`, use `npm ci`, `npm run dev` e, após alterar metadados, `npm run index`. Valide com `npm test && npm run check && npm run build`. Para alterações visuais, rode `npm run preview -- --host 127.0.0.1` e `npm run test:browser` em outro terminal. Confira também o PDF. O [README](README.md) descreve o preparo do Chromium e como ampliar o caderno.
