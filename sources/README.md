# Fontes da pesquisa

*Reality Transurfing. Steps I–V*, de Vadim Zeland, é a fonte primária para conferir como o autor usa os conceitos que inspiram o Manyfold. A nota [Conceitos do Transurfing](../knowledge/conceitos/transurfing.md) reúne as interpretações matemáticas propostas pelo projeto.

## Acervo local

Os caminhos abaixo são relativos a `sources/`. O Git ignora `local/`, portanto quem clonar o repositório precisa fornecer sua própria cópia para consultar a obra.

| Arquivo | Quando consultar |
| --- | --- |
| `local/chapters/000-intro.txt` | Para consultar a introdução. |
| `local/chapters/001-chapter.txt` a `019-chapter.txt` | Para localizar um conceito e ler a passagem em contexto. |
| `local/Reality transurfing. Steps I-V (Vadim Zeland).txt` | Para conferir a continuidade de uma passagem ou esclarecer dúvidas sobre a divisão em capítulos. |

## Como consultar e citar

Comece pela pergunta de pesquisa. Para poupar contexto, procure o termo nos capítulos e leia apenas os trechos relevantes. Evite carregar o livro inteiro ou todos os capítulos de uma vez.

Por exemplo, para investigar a intenção externa, execute na raiz do repositório o primeiro comando para localizar os arquivos e o segundo para examinar as ocorrências em um capítulo selecionado.

```sh
rg --no-ignore -il -F 'outer intention' sources/local/chapters/
rg -in -C 3 -F 'outer intention' sources/local/chapters/NNN-chapter.txt
```

Substitua `NNN` pelo número de um arquivo encontrado. O termo em inglês é uma sugestão de busca. Confirme a expressão usada na cópia antes de citá-la.

Na nota correspondente em `knowledge/`, registre separadamente o que Zeland escreve, como o Manyfold interpreta a passagem e o que os cálculos, as simulações ou as observações permitem concluir. Inclua autor, obra, título do capítulo ou seção e arquivo com intervalo de linhas. Os números de linha valem para a cópia consultada e podem mudar com a formatação.

Por exemplo, uma passagem pode esclarecer o sentido de [intenção externa](../knowledge/hipoteses/intencao-externa.md) na obra. A escolha de representar essa ideia por uma mudança de medida pertence ao Manyfold. A hipótese de influência externa segue sem validação empírica.
