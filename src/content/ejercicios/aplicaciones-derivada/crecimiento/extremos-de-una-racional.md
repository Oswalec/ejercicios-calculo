---
titulo: "Extremos de una función racional"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Prueba de la primera derivada"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-5, 5]
  y: [-0.8, 0.8]
  curvas:
    - expr: "x/(x^2 + 1)"
      etiqueta: 'f(x) = \dfrac{x}{x^2 + 1}'
  puntos:
    - x: -1
      y: -0.5
      etiqueta: '(−1, −1/2)'
    - x: 1
      y: 0.5
      etiqueta: '(1, 1/2)'
  descripcion: "f(x) = x/(x² + 1) tiene un mínimo local en (−1, −1/2) y un máximo local en (1, 1/2), y tiende a 0 en ambos extremos."
---

## Enunciado

Halla los extremos locales de $f(x) = \dfrac{x}{x^2 + 1}$.

## Solución

1. Derivamos con la regla del cociente:

   $$
   f'(x) = \frac{1 \cdot \left(x^2 + 1\right) - x \cdot 2x}{\left(x^2 + 1\right)^2} = \frac{1 - x^2}{\left(x^2 + 1\right)^2}
   $$

2. Números críticos: el denominador nunca se anula, así que solo $1 - x^2 = 0$, es decir, $x = \pm 1$.
3. Tabla de signos (el denominador es positivo; el signo lo da $1 - x^2 = (1 - x)(1 + x)$):

   | Intervalo | $1 + x$ | $1 - x$ | $f'(x)$ | $f$ |
   | --- | --- | --- | --- | --- |
   | $(-\infty, -1)$ | $-$ | $+$ | $-$ | decrece |
   | $(-1, 1)$ | $+$ | $+$ | $+$ | crece |
   | $(1, \infty)$ | $+$ | $-$ | $-$ | decrece |

4. En $x = -1$, $f'$ pasa de $-$ a $+$: mínimo local, $f(-1) = -\frac{1}{2}$.
5. En $x = 1$, $f'$ pasa de $+$ a $-$: máximo local, $f(1) = \frac{1}{2}$.

**Resultado final:** Mínimo local $\left(-1, -\dfrac{1}{2}\right)$ y máximo local $\left(1, \dfrac{1}{2}\right)$.
