---
titulo: "Esbozo de la gráfica de una cúbica"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "intermedio"
metodo: "Interceptos, extremos e inflexión"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-2.5, 2.5]
  y: [-3.5, 3.5]
  curvas:
    - expr: "x^3 - 3x"
      etiqueta: 'f(x) = x^3 - 3x'
  puntos:
    - { x: -1, y: 2, etiqueta: "máx (−1, 2)" }
    - { x: 1, y: -2, etiqueta: "mín (1, −2)" }
    - { x: 0, y: 0, etiqueta: "inflexión" }
  descripcion: "Cúbica impar con máximo local en (-1, 2), mínimo local en (1, -2) e inflexión en el origen; corta al eje x en 0 y en ±√3."
---

## Enunciado

Esboza la gráfica de $f(x) = x^3 - 3x$ indicando interceptos, extremos locales y punto de inflexión.

## Solución

1. **Interceptos y simetría**: $f(0) = 0$ y

   $$
   x^3 - 3x = x\left(x^2 - 3\right) = 0 \implies x = 0,\ x = \pm\sqrt{3} \approx \pm 1.73
   $$

   Además $f(-x) = -f(x)$: es impar, simétrica respecto del origen.
2. **Crecimiento y extremos**: $f'(x) = 3(x - 1)(x + 1)$.

   | Intervalo | $f'(x)$ | $f$ |
   | --- | --- | --- |
   | $(-\infty, -1)$ | $+$ | crece |
   | $(-1, 1)$ | $-$ | decrece |
   | $(1, \infty)$ | $+$ | crece |

   Máximo local $(-1, 2)$ y mínimo local $(1, -2)$.
3. **Concavidad**: $f''(x) = 6x$, negativa para $x < 0$ (hacia abajo) y positiva para $x > 0$ (hacia arriba). Inflexión en $(0, 0)$.
4. **Comportamiento extremo**: $f(x) \to -\infty$ cuando $x \to -\infty$ y $f(x) \to +\infty$ cuando $x \to +\infty$.
5. Con estos datos se traza la gráfica (ver figura).

**Resultado final:** Ceros en $0$ y $\pm\sqrt{3}$; máximo $(-1, 2)$; mínimo $(1, -2)$; inflexión $(0, 0)$.
