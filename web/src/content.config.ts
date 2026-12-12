import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const texto = z.string().trim().min(1);
const notas = defineCollection({
  loader: glob({ base: "../knowledge", pattern: "*/*.md" }),
  schema: z.object({
    id,
    tipo: z.enum(["conceito", "modelo", "hipotese", "experimento", "decisao", "referencia"]),
    titulo: texto,
    resumo: texto.max(120),
    status: texto,
    relacoes: z.array(id),
    historico: z.array(z.object({
      data: z.iso.date(),
      titulo: texto,
      resumo: texto,
    }).strict()).optional(),
    intuicao: texto.optional(),
    implementacao: z.array(z.string().regex(/^(core|tests)\/[a-z0-9.-]+\.ts$/)).optional(),
    capitulo: id,
    ordem: z.number().int().positive(),
  }).strict(),
});

export const collections = { notas };
