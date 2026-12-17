---
titulo: "Concavidad y punto de inflexión de una cúbica"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "basico"
metodo: "Signo de la segunda derivada"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1.5, 3.5]
  y: [-2, 6]
  curvas:
    - expr: "x^3 - 3x^2 + 4"
      etiqueta: 'f(x) = x^3 - 3x^2 + 4'
  puntos:
    - x: 1
      y: 2
      etiqueta: 'inflexión (1, 2)'
  descripcion: "f(x) = x³ − 3x² + 4 es cóncava hacia abajo a la izquierda de x = 1 y hacia arriba a la derecha; (1, 2) es el punto de inflexión."
---

## Enunciado

Estudia la concavidad de $f(x) = x^3 - 3x^2 + 4$ y halla su punto de inflexión.

## Solución

1. Criterio: si $f'' > 0$, la gráfica es cóncava hacia arriba; si $f'' < 0$, cóncava hacia abajo.
2. Derivadas:

   $$
   f'(x) = 3x^2 - 6x, \qquad f''(x) = 6x - 6 = 6(x - 1)
   $$

3. $f''(x) = 0$ en $x = 1$. Tabla de signos:

   | Intervalo | $f''(x) = 6(x - 1)$ | Concavidad |
   | --- | --- | --- |
   | $(-\infty, 1)$ | $-$ | hacia abajo |
   | $(1, \infty)$ | $+$ | hacia arriba |

4. La concavidad cambia en $x = 1$, y $f(1) = 1 - 3 + 4 = 2$: el punto de inflexión es $(1, 2)$.

**Resultado final:** Cóncava hacia abajo en $(-\infty, 1)$ y hacia arriba en $(1, \infty)$; inflexión en $(1, 2)$.
