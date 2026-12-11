import { executar, type Parametros, type Resultados } from "./modelo.ts";

export const PADRAO: Parametros = Object.freeze({
  T: 12,
  r: 0.45,
  k: 8,
  N: 5000,
  semente: 2026,
  lambda: 0.8,
});

const metodo = {
  versao: 1,
  codigo: "manyfold/1.0.0",
  origem: "Simulação sintética sob a medida de referência",
  algoritmo:
    "Propagação binomial exata, Monte Carlo com Mulberry32 por trajetória e passo, inclinação binária de p exata",
} as const;

export type Registro = typeof metodo & {
  readonly parametros: Readonly<Parametros>;
  readonly resultados: Readonly<Resultados>;
};

const campos = Object.keys(PADRAO);

function exigirCampos(valor: unknown, nomes: string[]): asserts valor is Record<string, unknown> {
  if (
    !valor ||
    typeof valor !== "object" ||
    Array.isArray(valor) ||
    Object.keys(valor).length !== nomes.length ||
    !nomes.every((nome) => Object.hasOwn(valor, nome))
  ) {
    throw new Error("Campos ausentes ou desconhecidos no registro.");
  }
}

function validarParametros(dados: unknown): asserts dados is Parametros {
  exigirCampos(dados, campos);
  // A volta da escala inteira evita rejeitar decimais válidos como 0,29.
  const faixa = (nome: keyof Parametros, min: number, max: number, escala = 1) => {
    const n = dados[nome];
    if (
      typeof n !== "number" ||
      !Number.isFinite(n) ||
      n < min ||
      n > max ||
      Math.round(n * escala) / escala !== n
    ) {
      throw new Error(`Parâmetro ${nome} fora da faixa ou do passo permitido.`);
    }
    return n;
  };
  const T = faixa("T", 4, 30);
  faixa("r", 0.05, 0.95, 100);
  faixa("k", 1, T);
  faixa("N", 100, 20000, 1 / 100);
  faixa("semente", 0, 4294967295);
  faixa("lambda", -5, 5, 20);
}

// A interface fornece resultados já apurados para não sortear de novo ao mover k ou λ.
export function registrar(parametros: Parametros, resultados?: Resultados): Registro {
  validarParametros(parametros);
  return Object.freeze({
    ...metodo,
    parametros: Object.freeze({ ...parametros }),
    resultados: Object.freeze({ ...(resultados ?? executar(parametros)) }),
  });
}

export function lerRegistro(json: string): Registro {
  let dados: unknown;
  try {
    dados = JSON.parse(json);
  } catch {
    throw new Error("JSON inválido. Selecione um registro exportado pelo laboratório.");
  }
  exigirCampos(dados, [...Object.keys(metodo), "parametros", "resultados"]);
  if (dados.versao !== metodo.versao || dados.codigo !== metodo.codigo) {
    throw new Error("Versão do registro ou do código incompatível.");
  }
  if (dados.origem !== metodo.origem || dados.algoritmo !== metodo.algoritmo) {
    throw new Error("Origem ou algoritmo incompatível com a simulação.");
  }
  validarParametros(dados.parametros);
  const novo = registrar(dados.parametros);
  exigirCampos(dados.resultados, Object.keys(novo.resultados));
  for (const [nome, esperado] of Object.entries(novo.resultados)) {
    const obtido = dados.resultados[nome];
    // Tolerância relativa para diferenças de ponto flutuante, inclusive em eventos raros.
    const tolerancia = nome === "acertos" ? 0 : 1e-12 * esperado;
    if (
      typeof obtido !== "number" ||
      !Number.isFinite(obtido) ||
      (nome !== "acertos" && (obtido < 0 || obtido > 1)) ||
      Math.abs(esperado - obtido) > tolerancia
    ) {
      throw new Error(`O resultado ${nome} não confere com a reprodução do cenário.`);
    }
  }
  return novo;
}

function pagina(base: string): URL {
  const url = new URL(base);
  if (!["http:", "https:", "file:"].includes(url.protocol)) {
    throw new Error("Protocolo de URL inválido para o caderno.");
  }
  return url;
}

export function urlCenario(base: string, parametros: Parametros): string {
  validarParametros(parametros);
  const url = pagina(base);
  url.search = "";
  url.searchParams.set("versao", String(metodo.versao));
  url.searchParams.set("codigo", metodo.codigo);
  for (const [nome, valor] of Object.entries(parametros)) {
    url.searchParams.set(nome, String(valor));
  }
  url.hash = "laboratorio-monte-carlo";
  return url.href;
}

export function lerCenario(url: string): Parametros | null {
  const query = pagina(url).searchParams;
  const nomes = ["versao", "codigo", ...campos];
  if (!nomes.some((nome) => query.has(nome))) return null;
  if (nomes.some((nome) => query.getAll(nome).length !== 1)) {
    throw new Error("O link do cenário tem campos ausentes ou repetidos.");
  }
  if (query.get("versao") !== String(metodo.versao) || query.get("codigo") !== metodo.codigo) {
    throw new Error("Versão do cenário incompatível.");
  }
  const parametros = Object.fromEntries(
    campos.map((nome) => {
      const valor = query.get(nome)!;
      return [nome, /^-?\d+(\.\d+)?$/.test(valor) ? Number(valor) : NaN];
    }),
  );
  validarParametros(parametros);
  return parametros;
}
