import { apurar, medidaInclinada, type Resultados } from "./modelo.ts";

type Varredura = { eixo: "k"; lambda: number } | { eixo: "lambda"; k: number };
export type Eixo = Varredura["eixo"];
export type Ponto = Resultados & { valor: number };

// Os dois percursos usam as mesmas contagens de referência. Cada ponto
// representa uma posição possível do controle, sem gerar novas trajetórias.
export function sensibilidade(
  exata: number[], contagens: number[], varredura: Varredura,
): Ponto[] {
  if (varredura.eixo === "k") {
    return Array.from({ length: exata.length - 1 }, (_, i) => ({
      valor: i + 1,
      ...apurar(exata, contagens, i + 1, varredura.lambda),
    }));
  }

  const { p, acertos, frequencia } = apurar(exata, contagens, varredura.k, 0);
  return Array.from({ length: 201 }, (_, i) => {
    // Os passos em vigésimos evitam acumular erro ao somar 0,05.
    const valor = (i - 100) / 20;
    return { valor, p, acertos, frequencia, q: medidaInclinada(p, valor) };
  });
}
