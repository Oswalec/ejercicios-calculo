---
titulo: "Segunda derivada y puntos de inflexión"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "intermedio"
metodo: "Signo de la segunda derivada"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-10, 6]
  curvas:
    - expr: "x^4 - 6x^2"
      etiqueta: 'f(x) = x^4 - 6x^2'
  puntos:
    - x: -1
      y: -5
      etiqueta: '(−1, −5)'
    - x: 1
      y: -5
      etiqueta: '(1, −5)'
  descripcion: "f(x) = x⁴ − 6x² cambia de concavidad en x = −1 y x = 1 (puntos de inflexión, ambos con y = −5)."
---

## Enunciado

Para la función

$$
f(x) = x^4 - 6x^2,
$$

halla $f''(x)$ y los puntos de inflexión.

## Solución

1. Criterio de concavidad: si $f'' > 0$ en un intervalo, $f$ es cóncava hacia arriba; si $f'' < 0$, cóncava hacia abajo. Un punto de inflexión es donde la concavidad cambia.
2. Primera y segunda derivada:

   $$
   f'(x) = 4x^3 - 12x, \qquad f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)
   $$

3. Candidatos a inflexión: $f''(x) = 0$ en $x = -1$ y $x = 1$.
4. Tabla de signos de $f''$:

   | Intervalo | $x + 1$ | $x - 1$ | $f''(x)$ | Concavidad |
   | --- | --- | --- | --- | --- |
   | $(-\infty, -1)$ | $-$ | $-$ | $+$ | hacia arriba |
   | $(-1, 1)$ | $+$ | $-$ | $-$ | hacia abajo |
   | $(1, \infty)$ | $+$ | $+$ | $+$ | hacia arriba |

5. La concavidad cambia en ambos candidatos: son puntos de inflexión. Como $f(\pm 1) = 1 - 6 = -5$, los puntos son $(-1, -5)$ y $(1, -5)$.

**Resultado final:** $f''(x) = 12x^2 - 12$; puntos de inflexión en $x = -1$ y $x = 1$
