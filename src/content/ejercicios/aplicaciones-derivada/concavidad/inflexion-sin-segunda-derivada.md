---
titulo: "Punto de inflexión donde f'' no existe"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "avanzado"
metodo: "Cambio de signo de f'' alrededor de un punto"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-2, 2]
  curvas:
    - expr: "cbrt(x)"
      etiqueta: 'f(x) = \sqrt[3]{x}'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
  descripcion: "La gráfica de ∛x cambia de cóncava hacia arriba a cóncava hacia abajo en el origen, donde su tangente es vertical."
---

## Enunciado

Demuestra que $f(x) = \sqrt[3]{x}$ tiene un punto de inflexión en el origen, aunque $f''(0)$ no existe.

## Solución

1. Definición: un punto de inflexión es un punto de la gráfica, con $f$ continua allí, donde la concavidad cambia. **No** se exige que $f''$ exista en él.
2. Derivadas para $x \neq 0$:

   $$
   f'(x) = \frac{1}{3}x^{-2/3}, \qquad f''(x) = -\frac{2}{9}x^{-5/3}
   $$

3. Signo de $f''$ ($x^{-5/3}$ tiene el signo de $x$):

   | Intervalo | $x^{-5/3}$ | $f''(x)$ | Concavidad |
   | --- | --- | --- | --- |
   | $(-\infty, 0)$ | $-$ | $+$ | hacia arriba |
   | $(0, \infty)$ | $+$ | $-$ | hacia abajo |

4. $f$ es continua en $0$ y la concavidad cambia allí: $(0, 0)$ es un punto de inflexión, con tangente vertical, aunque $f''(0)$ no existe.

**Resultado final:** $(0, 0)$ es un punto de inflexión de $\sqrt[3]{x}$, aunque $f''(0)$ no existe.
