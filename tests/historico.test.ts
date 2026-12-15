import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";
import { lerHistorico, separarNota } from "../web/src/historico-git.ts";
import { conferirRelacoes } from "../web/src/relacoes.ts";

function pasta(t: TestContext) {
  const raiz = realpathSync(mkdtempSync(join(tmpdir(), "manyfold-historico-")));
  const ambiente = { ...process.env };
  // O leitor chama Git em um subprocesso. Isole inclusive GIT_DIR, os hooks e as configurações do usuário.
  const isolado = {
    HOME: raiz, XDG_CONFIG_HOME: raiz, GIT_CONFIG_NOSYSTEM: "1", GIT_CEILING_DIRECTORIES: dirname(raiz),
    GIT_AUTHOR_NAME: "Lúcia", GIT_AUTHOR_EMAIL: "autora@example.invalid",
    GIT_COMMITTER_NAME: "Editor", GIT_COMMITTER_EMAIL: "editor@example.invalid",
    GIT_AUTHOR_DATE: "2026-12-11T23:45:00-03:00", GIT_COMMITTER_DATE: "2026-12-12T03:00:00Z",
  };
  const chaves = new Set(["PATH", ...Object.keys(isolado), ...Object.keys(ambiente).filter(k => k.startsWith("GIT_"))]);
  function aplicar(valores: NodeJS.ProcessEnv) {
    for (const chave of chaves) {
      if (valores[chave] === undefined) delete process.env[chave];
      else process.env[chave] = valores[chave];
    }
  }
  t.after(() => {
    aplicar(ambiente);
    rmSync(raiz, { recursive: true, force: true });
  });
  aplicar({ ...isolado, PATH: ambiente.PATH });
  const git = (...args: string[]) => execFileSync("git", args, { cwd: raiz, encoding: "utf8", env: process.env }).trim();
  function escrever(caminho: string, conteudo: string) {
    const arquivo = join(raiz, caminho);
    mkdirSync(dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, conteudo);
  }
  function registrar(titulo: string, trailers = "") {
    git("add", "--all");
    git("commit", "-qm", titulo, "-m", trailers);
    return git("rev-parse", "HEAD");
  }
  return { raiz, git, escrever, registrar };
}

test("separarNota normaliza quebras de linha e ordem dos campos sem misturar texto e contexto", () => {
  const campos = [
    "titulo: Medição",
    "relacoes: [{ alvo: setores, tipo: depende, motivo: Define o alvo. }]",
    "implementacao: [core/modelo.ts, tests/modelo.test.ts]",
    "status: hipótese",
  ];
  const nota = (ordem: string[]) => ["---", ...ordem, "---", "", "### Ação", "", "Texto.", ""].join("\r\n");
  const esperado = {
    texto: "### Ação\n\nTexto.",
    contexto: "Código · core/modelo.ts\nCódigo · tests/modelo.test.ts\nRelação · depende de · setores · Define o alvo.\nEstado · hipótese\nTítulo · Medição",
  };
  assert.deepEqual(separarNota(nota(campos)), esperado);
  assert.deepEqual(separarNota(nota(campos.toReversed())), esperado);
  campos[1] = "relacoes: [{ motivo: Define o alvo., tipo: depende, alvo: setores }]";
  assert.deepEqual(separarNota(nota(campos)), esperado);
});

test("classificar uma referência preserva a citação e aparece como mudança de contexto", () => {
  const antiga = '---\nid: fontes\n---\n<div class="ref" id="ref-1">\n[1] Obra.\n</div>';
  const atual = antiga.replace('id="ref-1"', 'id="ref-1" data-tipo="Livro"');
  assert.equal(separarNota(antiga).texto, separarNota(atual).texto);
  assert.match(separarNota(atual).contexto, /Fonte \[1\] · Livro/);
});

test("edições sem cabeçalho ou com YAML ilegível preservam o texto integral", () => {
  for (const texto of ["Texto antigo.", "---\ntitulo: [\n---\nCorpo."]) {
    assert.deepEqual(separarNota(texto), { texto, contexto: "" });
  }
});

test("a leitura sem repositório, sem commits ou sem executável Git permite a edição estática", t => {
  const { raiz, git } = pasta(t);
  const conferir = () => assert.deepEqual(lerHistorico([], [], {}, raiz), { entregas: [], versoes: {} });
  conferir();
  git("init", "-q", "--template=");
  conferir();
  process.env.PATH = raiz;
  conferir();
});

const nota = { id: "acao", titulo: "Ação", caminho: "modelos/acao.md", implementacao: ["core/acao.ts", "tests/acao.test.ts"] };
const arquivo = "knowledge/" + nota.caminho;

test("histórico separa autoria, revisão, créditos explícitos e alterações locais dentro do escopo", t => {
  const { raiz, git, escrever, registrar } = pasta(t);
  git("init", "-q", "--template=");
  escrever(arquivo, "---\nstatus: proposta\n---\nAção e intenção.");
  escrever("knowledge/STATE.md", "Fase II");
  escrever("knowledge/experimentos/execucoes/setor-8.json", "{}");
  escrever("core/acao.ts", "// cálculo");
  escrever("README.md", "Fora do escopo.");
  const inicial = registrar("Primeira versão", "Agente: Codex\nRevisado-por: João\nRevisado-por: Ana");
  escrever(arquivo, "---\nstatus: hipótese\n---\nAção e intenção.");
  escrever("tests/acao.test.ts", "// teste");
  const revisao = registrar("Atualiza classificação", "Agente: Antigo");
  escrever("README.md", "Outra alteração fora do escopo.");
  registrar("Apenas documentação");

  escrever(arquivo, "---\nstatus: hipótese\n---\nTexto atual.");
  git("add", arquivo);
  escrever(arquivo, "---\nstatus: hipótese\n---\nTexto mais recente.");
  escrever("web/css/tema local.css", "/* interface */");
  escrever("README.md", "Ainda fora do escopo.");
  const credito = { agente: "Claude Code", origem: "Diário de pesquisa", revisadoPor: "Lia" };
  const { entregas, versoes } = lerHistorico([nota], ["execucao-setor-8", "execucao-setor-12"], {
    [revisao]: credito,
  }, raiz);

  assert.deepEqual(entregas, [
    {
      id: "local", titulo: "Alterações locais", autor: "", data: "", agente: "", revisadoPor: "",
      notas: ["acao"], execucoes: [], codigo: [], secoes: ["Interface"], total: 2,
    },
    {
      id: revisao, titulo: "Atualiza classificação", autor: "Lúcia", data: "2026-12-11", ...credito,
      notas: ["acao"], execucoes: [], codigo: ["acao"], secoes: ["Testes"], total: 2,
    },
    {
      id: inicial, titulo: "Primeira versão", autor: "Lúcia", data: "2026-12-11", agente: "Codex", revisadoPor: "João, Ana",
      notas: ["acao"], execucoes: ["execucao-setor-8"], codigo: ["acao"], secoes: ["Estado da pesquisa", "Cálculos"], total: 4,
    },
  ]);
  assert.deepEqual(versoes.acao, [
    { id: "local", texto: "Texto mais recente.", contexto: "Estado · hipótese" },
    { id: revisao, texto: "Ação e intenção.", contexto: "Estado · hipótese" },
    { id: inicial, texto: "Ação e intenção.", contexto: "Estado · proposta" },
  ]);
});

test("recriar uma nota interrompe suas versões na remoção sem perder o restante do lote de blobs", t => {
  const { raiz, git, escrever, registrar } = pasta(t);
  git("init", "-q", "--template=");
  const outra = { id: "revisao", titulo: "Revisão", caminho: "decisoes/revisao.md" };
  escrever(arquivo, "Nota original.");
  escrever("knowledge/" + outra.caminho, "Revisão da hipótese λ.");
  const inicio = registrar("Cria duas notas");
  unlinkSync(join(raiz, arquivo));
  registrar("Remove uma nota");
  escrever(arquivo, "Nova definição.");
  const nova = registrar("Reutiliza o caminho");
  const { versoes } = lerHistorico([nota, outra], [], {}, raiz);
  assert.deepEqual(versoes, {
    acao: [{ id: nova, texto: "Nova definição.", contexto: "" }],
    revisao: [{ id: inicio, texto: "Revisão da hipótese λ.", contexto: "" }],
  });
});

test("relações aceitam reciprocidade entre notas e exigem destino único, tipo conhecido e motivo", () => {
  const ids = new Set(["modelo", "setores"]);
  const relacao = { alvo: "setores", tipo: "depende", motivo: "Delimita o evento." };
  const conferir = (...relacoes: typeof relacao[]) => conferirRelacoes("modelo", relacoes, ids);
  conferir(relacao);
  conferirRelacoes("setores", [{ alvo: "modelo", tipo: "motiva", motivo: "Orienta a análise." }], ids);
  assert.throws(() => conferir({ ...relacao, alvo: "ausente" }), /inexistente/);
  assert.throws(() => conferir({ ...relacao, alvo: "modelo" }), /circular/);
  assert.throws(() => conferir(relacao, { ...relacao, tipo: "cita" }), /repetida/);
  assert.throws(() => conferir({ ...relacao, tipo: "constructor" }), /tipo e motivo/);
  assert.throws(() => conferir({ ...relacao, motivo: "  " }), /tipo e motivo/);
});
