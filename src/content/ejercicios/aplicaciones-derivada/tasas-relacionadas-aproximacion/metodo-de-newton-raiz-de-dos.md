---
titulo: "Método de Newton para aproximar √2"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "intermedio"
metodo: "Método de Newton-Raphson"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [0.8, 2]
  y: [-1.5, 2]
  curvas:
    - expr: "x^2 - 2"
      etiqueta: 'f(x) = x^2 - 2'
    - expr: "2x - 3"
      estilo: "referencia"
    - expr: "3x - 4.25"
      estilo: "referencia"
  segmentos:
    - de: [1.5, 0]
      a: [1.5, 0.25]
      estilo: "referencia"
  puntos:
    - x: 1
      y: -1
      etiqueta: 'x₀'
    - x: 1.5
      y: 0
      etiqueta: 'x₁'
    - x: 1.4167
      y: 0
      etiqueta: 'x₂'
  descripcion: "Desde x₀ = 1, la tangente a y = x² − 2 corta al eje x en x₁ = 1.5; la tangente en x₁ lo corta en x₂ ≈ 1.4167, y así las aproximaciones se acercan a √2."
---

## Enunciado

Aplica tres iteraciones del método de Newton a $f(x) = x^2 - 2$, desde $x_0 = 1$, para aproximar $\sqrt{2}$.

## Solución

1. **Método de Newton**: desde una aproximación $x_n$, la siguiente es el corte de la tangente con el eje $x$:

   $$
   x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
   $$

2. Con $f(x) = x^2 - 2$ y $f'(x) = 2x$, la fórmula se simplifica:

   $$
   x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{x_n}{2} + \frac{1}{x_n}
   $$

3. Iteraciones desde $x_0 = 1$:

   | $n$ | $x_n$ | $x_{n+1} = \frac{x_n}{2} + \frac{1}{x_n}$ |
   | --- | --- | --- |
   | $0$ | $1$ | $0.5 + 1 = 1.5$ |
   | $1$ | $1.5$ | $0.75 + 0.666667 = 1.416667$ |
   | $2$ | $1.416667$ | $0.708333 + 0.705882 = 1.414216$ |

4. El valor real es $\sqrt{2} = 1.414214\ldots$: tras tres iteraciones ya hay cinco decimales correctos.

**Resultado final:** $x_3 \approx 1.414216$, que aproxima $\sqrt{2}$.
