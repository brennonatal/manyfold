# Espaço das variantes

Como calcular a probabilidade de alcançar um estado futuro quando há muitos caminhos possíveis? Inspirado em *Reality Transurfing*, de Vadim Zeland, o Manyfold representa cada caminho como uma trajetória e chama de **setor** o conjunto de trajetórias que satisfazem um critério.

**Proposta de pesquisa · v0.1 · dezembro de 2026.** A intenção externa é uma hipótese sem validação empírica. Os laboratórios usam exemplos analíticos e simulações sintéticas. Escolher λ impõe uma mudança de medida por definição.

Para ler diretamente no checkout, abra o [mapa de assuntos](knowledge/INDEX.md), o [estado da investigação](knowledge/STATE.md) ou o [guia por tarefa](AGENTS.md).

## Rodar o caderno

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

Cada aba tem sua própria área de leitura. O Caderno termina nas referências. Os links dos capítulos abrem o modelo correspondente em Laboratório. Trocar de aba mantém os controles e a comparação enquanto a página estiver aberta. A impressão reúne todas as áreas em um PDF.

Para testar a edição gerada no Chromium, deixe a prévia ativa e, em outro terminal em `web/`, execute

```sh
npx playwright install chromium
npm run test:browser
```

A suíte testa celular e desktop com e sem JavaScript, tanto no disco quanto em HTTP. A variável `PREVIA` permite informar outro endereço. O build valida o índice, os metadados, as relações, as âncoras, o TeX renderizado, os exemplos numéricos e os registros. A disponibilidade das fontes externas não é requisito para compilar.

## Reproduzir a primeira investigação

1. Abra [Mudança de medida](http://127.0.0.1:4321/#laboratorio-medida). Com p = 10%, passe de λ = 0,8 para λ = 0. O resultado volta de 19,8% a 10%.
2. Em [Trajetórias e setores](http://127.0.0.1:4321/#laboratorio-monte-carlo), alterne entre a rede e a distribuição final. A espessura representa a massa de referência que atravessa cada conexão. **Fixar para comparar** guarda o cenário atual em memória.
3. Mova k de 8 para 12. A amostra é a mesma. Mudar λ altera apenas q, calculada a partir de p exata. **Nova amostra** avança a semente.
4. Em **Para o agente**, copie a ficha Markdown. **Copiar link** gera uma URL para aquele estado. **Exportar JSON** salva um registro versionado. **Abrir JSON** confere versão, origem, algoritmo e parâmetros, repete a execução e verifica os resultados antes de aplicar o cenário.

Com T = 12, r = 0,45, N = 5.000, Mulberry32, semente 2026 e λ = 0,8, os [registros](knowledge/experimentos/execucoes/) reproduzem os seguintes valores.

| Setor final | Referência exata | Acertos | Frequência | Inclinada exata |
| --- | ---: | ---: | ---: | ---: |
| S₁₂ ≥ 8 | 11,174% | 539 | 10,78% | 21,873% |
| S₁₂ ≥ 12 | 0,006895% | 0 | 0,00% | 0,015344% |

[Experimentos](http://127.0.0.1:4321/#experimentos) mostra o método, o JSON e o link de reprodução. O [Diário](knowledge/decisoes/amostra-fixa.md) explica por que a amostra fica fixa.

## Como ampliar

- **Conceito.** Use [setores.md](knowledge/conceitos/setores.md) como exemplo. Crie `knowledge/conceitos/<id>.md` com ID estável igual ao nome do arquivo, tipo, título, resumo, status, relações por ID, capítulo e ordem livre dentro dele. Escreva em Markdown com `$...$` ou `$$` em linhas próprias. Rode `npm run index` em `web/`. O Atlas e o capítulo usam os mesmos metadados. O esquema está em [content.config.ts](web/src/content.config.ts).
- **Laboratório.** Escreva a função pura em `core/` e um teste em `tests/*.test.ts`. Siga [Medida.svelte](web/src/labs/Medida.svelte) para a interface em TypeScript. Em [index.astro](web/src/pages/index.astro), adicione o componente à lista `modelos`, com ID próprio e a unidade de origem. Hidrate-o no script da página. Preserve um resultado inicial legível sem JavaScript. [offline.mjs](web/scripts/offline.mjs) empacota essa mesma entrada para o disco.
- **Resultado.** Exporte um JSON no laboratório, reabra-o e selecione explicitamente o arquivo que merece entrar em `knowledge/experimentos/execucoes/`. Acrescente a interpretação e os limites em Markdown, seguindo [setor-binomial.md](knowledge/experimentos/setor-binomial.md). Use `capitulo: experimentos` e atualize o índice. Registre decisões em `knowledge/decisoes/` com `capitulo: diario`. Ao mudar o algoritmo, revise a versão em [registro.ts](core/registro.ts) e a compatibilidade dos registros existentes.

## Referência de migração

Em `abd172b`, a capa escura com trajetórias e o sumário lateral passavam a uma coluna e uma faixa de navegação no celular. Os capítulos eram montados por scripts. A edição original tinha 51 expressões MathML, 11 anotações TeX, duas figuras internas e oito referências. Os nove textos e os links diretos foram preservados. Agora o KaTeX inclui TeX e MathML também nas expressões em linha. A impressão A4 usa o tema claro e mantém os parâmetros e o gráfico selecionado.
