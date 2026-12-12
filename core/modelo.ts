export type Parametros = {
  T: number;
  r: number;
  k: number;
  N: number;
  semente: number;
  lambda: number;
};

export type Resultados = {
  p: number;
  acertos: number;
  frequencia: number;
  q: number;
};

// Inclinação do indicador do setor. Para λ positivo, dividir ambos os
// termos por exp(λ) evita estouro. Os extremos preservam o suporte.
export function medidaInclinada(p: number, lambda: number): number {
  if (p === 0 || p === 1 || lambda === 0) return p;
  if (lambda > 0) return p / (p + (1 - p) * Math.exp(-lambda));
  const peso = p * Math.exp(lambda);
  return peso / (1 - p + peso);
}

// Na linha t, a coluna s contém P₀(S_t = s). A massa se divide entre
// permanecer em s e subir para s + 1.
export function distribuicoes(T: number, r: number): number[][] {
  const linhas = [[1]];
  for (let t = 0; t < T; t++) {
    const proxima = Array<number>(t + 2).fill(0);
    linhas[t].forEach((massa, s) => {
      proxima[s] += massa * (1 - r);
      proxima[s + 1] += massa * r;
    });
    linhas.push(proxima);
  }
  return linhas;
}

export function distribuicaoExata(T: number, r: number): number[] {
  return distribuicoes(T, r)[T];
}

// Mulberry32. A ordem dos sorteios é parte do protocolo de reprodução.
function gerador(semente: number) {
  let estado = semente >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Histograma de contagens sob a referência, independente de k e λ.
export function simular(T: number, r: number, N: number, semente: number): number[] {
  const sortear = gerador(semente);
  const contagens = Array<number>(T + 1).fill(0);
  for (let i = 0; i < N; i++) {
    let estado = 0;
    for (let t = 0; t < T; t++) {
      if (sortear() < r) estado++;
    }
    contagens[estado]++;
  }
  return contagens;
}

function somaDesde(valores: number[], k: number): number {
  return valores.slice(Math.max(0, k)).reduce((soma, valor) => soma + valor, 0);
}

export function probabilidadeDoSetor(distribuicao: number[], k: number): number {
  // Somar a cauda diretamente evita perder eventos raros por subtração.
  // O limite superior absorve arredondamentos da soma de massas.
  return k <= 0 ? 1 : Math.min(1, somaDesde(distribuicao, k));
}

export function apurar(
  exata: number[],
  contagens: number[],
  k: number,
  lambda: number,
): Resultados {
  const p = probabilidadeDoSetor(exata, k);
  const acertos = somaDesde(contagens, k);
  const frequencia = acertos / somaDesde(contagens, 0);
  return { p, acertos, frequencia, q: medidaInclinada(p, lambda) };
}

export function executar({ T, r, N, semente, k, lambda }: Parametros): Resultados {
  return apurar(distribuicaoExata(T, r), simular(T, r, N, semente), k, lambda);
}
