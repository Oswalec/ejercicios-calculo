---
titulo: "Extremos absolutos de x + 4/x"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Método del intervalo cerrado"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [0, 5]
  y: [0, 7]
  curvas:
    - expr: "x + 4/x"
      estilo: "referencia"
      desde: 0.6
    - expr: "x + 4/x"
      etiqueta: 'f(x) = x + \dfrac{4}{x}'
      estilo: "principal"
      desde: 1
      hasta: 4
  puntos:
    - x: 1
      y: 5
      etiqueta: '(1, 5)'
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
    - x: 4
      y: 5
      etiqueta: '(4, 5)'
  descripcion: "En [1, 4], f(x) = x + 4/x tiene su mínimo absoluto 4 en x = 2 y su máximo absoluto 5 en ambos extremos."
---

## Enunciado

Halla el máximo y el mínimo absolutos de $f(x) = x + \dfrac{4}{x}$ en $[1, 4]$.

## Solución

1. Método del intervalo cerrado: $f$ es continua en $[1, 4]$ (allí $x \neq 0$), así que alcanza máximo y mínimo absolutos.
2. Números críticos:

   $$
   f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2} = 0 \implies x = \pm 2
   $$

   Solo $x = 2$ está en $[1, 4]$.
3. Evaluamos en el número crítico y en los extremos:

   | $x$ | $1$ | $2$ | $4$ |
   | --- | --- | --- | --- |
   | $f(x)$ | $1 + 4 = 5$ | $2 + 2 = 4$ | $4 + 1 = 5$ |

4. El menor valor es $4$ y el mayor es $5$, que se alcanza en ambos extremos.

**Resultado final:** Mínimo absoluto $4$ en $x = 2$; máximo absoluto $5$ en $x = 1$ y $x = 4$.
