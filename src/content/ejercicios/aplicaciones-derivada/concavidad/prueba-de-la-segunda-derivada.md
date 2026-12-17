---
titulo: "Prueba de la segunda derivada"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "basico"
metodo: "Prueba de la segunda derivada"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-2.5, 3.5]
  y: [-25, 12]
  curvas:
    - expr: "2x^3 - 3x^2 - 12x"
      etiqueta: 'f(x) = 2x^3 - 3x^2 - 12x'
  puntos:
    - x: -1
      y: 7
      etiqueta: 'máx (−1, 7)'
    - x: 2
      y: -20
      etiqueta: 'mín (2, −20)'
  descripcion: "f(x) = 2x³ − 3x² − 12x tiene un máximo local en (−1, 7) y un mínimo local en (2, −20)."
---

## Enunciado

Clasifica los puntos críticos de $f(x) = 2x^3 - 3x^2 - 12x$ con la prueba de la segunda derivada.

## Solución

1. Prueba de la segunda derivada: si $f'(c) = 0$ y $f''(c) < 0$, hay un máximo local en $c$; si $f''(c) > 0$, un mínimo local.
2. Números críticos:

   $$
   f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 \implies x = -1,\ x = 2
   $$

3. Segunda derivada: $f''(x) = 12x - 6$.
4. Evaluamos en cada número crítico:

   | $c$ | $f''(c)$ | Conclusión | $f(c)$ |
   | --- | --- | --- | --- |
   | $-1$ | $-18 < 0$ | máximo local | $-2 - 3 + 12 = 7$ |
   | $2$ | $18 > 0$ | mínimo local | $16 - 12 - 24 = -20$ |

5. Intuición: $f'' < 0$ significa que la curva es cóncava hacia abajo («sombrero»), así que el punto crítico es una cima.

**Resultado final:** Máximo local $(-1, 7)$; mínimo local $(2, -20)$.
