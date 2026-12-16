import { z } from "astro/zod";
import { SLUGS_TEMAS } from "../data/temas.ts";

export const DIFICULTADES = ["basico", "intermedio", "avanzado"] as const;

const rango = z.tuple([z.number(), z.number()]);

// Gráfica opcional, dibujada desde la fórmula por src/lib/grafica.mjs.
const punto2 = z.tuple([z.number(), z.number()]);
const estiloTrazo = z.enum(["principal", "secundaria", "referencia"]);

export const esquemaGrafica = z
  .object({
    x: rango,
    y: rango,
    ubicacion: z.enum(["enunciado", "solucion"]).optional(),
    descripcion: z.string().min(1),
    // false: esquema geométrico sin cuadrícula ni ejes (escalera, cono, caja…).
    ejes: z.boolean().optional(),
    curvas: z
      .array(
        z
          .object({
            expr: z.string().min(1),
            etiqueta: z.string().optional(),
            estilo: estiloTrazo.optional(),
            desde: z.number().optional(),
            hasta: z.number().optional(),
            // Más muestras para curvas que oscilan rápido, como sen(1/x).
            muestras: z.number().int().min(100).max(5000).optional(),
          })
          .strict(),
      )
      .optional(),
    // Región sombreada entre dos fórmulas (área, sólidos de revolución, sumas).
    regiones: z
      .array(
        z
          .object({
            arriba: z.string().min(1),
            abajo: z.string().min(1).optional(),
            desde: z.number(),
            hasta: z.number(),
            estilo: z.enum(["principal", "secundaria"]).optional(),
          })
          .strict(),
      )
      .optional(),
    segmentos: z
      .array(
        z
          .object({
            de: punto2,
            a: punto2,
            estilo: estiloTrazo.optional(),
          })
          .strict(),
      )
      .optional(),
    textos: z
      .array(
        z.object({ x: z.number(), y: z.number(), texto: z.string() }).strict(),
      )
      .optional(),
    puntos: z
      .array(
        z
          .object({
            x: z.number(),
            y: z.number(),
            etiqueta: z.string().optional(),
            abierto: z.boolean().optional(),
          })
          .strict(),
      )
      .optional(),
  })
  .strict()
  .refine(
    (g) => (g.curvas?.length ?? 0) + (g.segmentos?.length ?? 0) > 0,
    "La gráfica necesita al menos una curva o un segmento",
  );

export const esquemaEjercicio = z
  .object({
    titulo: z.string().min(1),
    tema: z.enum(SLUGS_TEMAS),
    seccion: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    dificultad: z.enum(DIFICULTADES),
    metodo: z.string().min(1),
    orden: z.number().int().positive(),
    grafica: esquemaGrafica.optional(),
  })
  .strict();

export type DatosEjercicio = z.infer<typeof esquemaEjercicio>;
