// O sujeito da leitura é sempre a nota em foco. O motivo preserva a voz da origem.
export const rotulos = {
  depende: { direta: "depende de", inversa: "é base de" },
  deriva: { direta: "deriva de", inversa: "dá origem a" },
  sustenta: { direta: "sustenta", inversa: "tem apoio em" },
  contradiz: { direta: "contradiz", inversa: "contradiz" },
  aplica: { direta: "aplica", inversa: "tem aplicação em" },
  motiva: { direta: "motiva", inversa: "tem motivação em" },
  discute: { direta: "discute", inversa: "é tema de" },
  delimita: { direta: "delimita", inversa: "tem limites em" },
  cita: { direta: "cita", inversa: "é fonte para" },
  propoe: { direta: "propõe", inversa: "é proposta de" },
} satisfies Record<string, { direta: string; inversa: string }>;

export const tiposRelacao = Object.keys(rotulos) as (keyof typeof rotulos)[];

export function conferirRelacoes(id: string, relacoes: { alvo: string; tipo: string; motivo: string }[], ids: Set<string>) {
  const destinos = new Set<string>();
  for (const relacao of relacoes) {
    const { alvo, tipo, motivo } = relacao;
    const onde = id + " → " + alvo;
    if (!ids.has(alvo)) throw Error("Relação inexistente em " + onde);
    if (alvo === id || destinos.has(alvo)) throw Error("Relação circular direta ou repetida em " + onde);
    if (!Object.hasOwn(rotulos, tipo) || typeof motivo !== "string" || !motivo.trim()) {
      throw Error("Informe tipo e motivo da relação em " + onde);
    }
    destinos.add(alvo);
  }
}
