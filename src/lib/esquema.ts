import { z } from "astro/zod";
import { SLUGS_TEMAS } from "../data/temas.ts";

export const DIFICULTADES = ["basico", "intermedio", "avanzado"] as const;

const rango = z.tuple([z.number(), z.number()]);

// Gráfica opcional, dibujada desde la fórmula por src/lib/grafica.mjs.
const punto2 = z.tuple([z.number(), z.number()]);
const estiloTrazo = z.enum(["principal", "secundaria", "referencia"]);

const esquemaCartesiana = z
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
            // Curva polar r = expr, con x como ángulo θ (desde/hasta en radianes).
            polar: z.boolean().optional(),
            // Curva paramétrica: x = exprX(t), y = expr(t) (t se escribe como x).
            exprX: z.string().min(1).optional(),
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
            // Región polar entre r = abajo y r = arriba, con θ en [desde, hasta].
            polar: z.boolean().optional(),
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

// Recta numérica por filas (ejercicios de dominio): src/lib/recta.mjs.
const esquemaRecta = z
  .object({
    tipo: z.literal("recta"),
    x: rango,
    ubicacion: z.enum(["enunciado", "solucion"]).optional(),
    descripcion: z.string().min(1),
    marcas: z
      .array(
        z.union([
          z.number(),
          z.object({ x: z.number(), texto: z.string() }).strict(),
        ]),
      )
      .optional(),
    filas: z
      .array(
        z
          .object({
            etiqueta: z.string().min(1),
            resultado: z.boolean().optional(),
            // Sin desde (o sin hasta): el intervalo sigue hasta −∞ (o +∞).
            tramos: z
              .array(
                z
                  .object({
                    desde: z.number().optional(),
                    hasta: z.number().optional(),
                    cerrado: z.tuple([z.boolean(), z.boolean()]).optional(),
                  })
                  .strict(),
              )
              .optional(),
            excluye: z.array(z.number()).optional(),
            signos: z
              .array(z.object({ x: z.number(), texto: z.string() }).strict())
              .optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export const esquemaGrafica = z.union([esquemaRecta, esquemaCartesiana]);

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
