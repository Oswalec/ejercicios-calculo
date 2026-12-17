---
titulo: "Rango mediante el discriminante"
tema: "funciones"
seccion: "rango"
dificultad: "avanzado"
metodo: "Despeje de x y condición del discriminante"
orden: 10
---

## Enunciado

Halla el rango de

$$
f(x) = \frac{x}{x^2 + 1}
$$

## Solución

1. **Método**: el dominio es $\mathbb{R}$. Un valor $y$ está en el rango si la ecuación $y = \frac{x}{x^2 + 1}$ tiene solución real en $x$.
2. **Quitamos el denominador** (es positivo) y ordenamos como ecuación en $x$:

   $$
   yx^2 + y = x \implies yx^2 - x + y = 0
   $$

3. **Caso $y = 0$**: queda $-x = 0$, con solución $x = 0$. El $0$ está en el rango.
4. **Caso $y \neq 0$**: es cuadrática en $x$, y tiene solución real si y solo si su discriminante es no negativo:

   $$
   \Delta = (-1)^2 - 4 \cdot y \cdot y = 1 - 4y^2 \ge 0 \iff y^2 \le \frac{1}{4} \iff -\frac{1}{2} \le y \le \frac{1}{2}
   $$

5. **Juntamos** ambos casos: el rango es $\left[-\frac{1}{2}, \frac{1}{2}\right]$.
6. **Comprobación** de los extremos: $f(1) = \frac{1}{2}$ y $f(-1) = -\frac{1}{2}$.

**Resultado final:** $\operatorname{Ran} f = \left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$
