---
titulo: "Integral inmediata de un polinomio"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "Regla de la potencia para integrales"
orden: 1
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int (6x^2 - 4x + 5)\,dx
$$

## Solución

1. Fórmulas que usaremos:
   - Linealidad: $\int \left[af(x) + bg(x)\right] dx = a\int f(x)\,dx + b\int g(x)\,dx$.
   - Regla de la potencia: $\displaystyle \int x^n\,dx = \frac{x^{n+1}}{n + 1} + C$, para $n \neq -1$.
2. Separamos término a término:

   $$
   \int \left(6x^2 - 4x + 5\right) dx = 6\int x^2\,dx - 4\int x\,dx + 5\int dx
   $$

3. Aplicamos la regla de la potencia a cada término:

   $$
   6 \cdot \frac{x^3}{3} - 4 \cdot \frac{x^2}{2} + 5x = 2x^3 - 2x^2 + 5x
   $$

4. Agregamos una sola constante de integración: $2x^3 - 2x^2 + 5x + C$.
5. Comprobación: $\left(2x^3 - 2x^2 + 5x\right)' = 6x^2 - 4x + 5$.

**Resultado final:** $\displaystyle \int (6x^2 - 4x + 5)\,dx = 2x^3 - 2x^2 + 5x + C$
