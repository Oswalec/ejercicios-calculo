---
titulo: "Factor repetido hallado con Ruffini"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "intermedio"
metodo: "Factorización por división sintética (Ruffini)"
orden: 4
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 1} \frac{x^3 - 3x + 2}{x^3 - x^2 - x + 1}
$$

## Solución

1. **Sustitución directa**: numerador $1 - 3 + 2 = 0$ y denominador $1 - 1 - 1 + 1 = 0$. Es $\frac{0}{0}$: $x - 1$ es factor de ambos.
2. **Numerador por Ruffini**, dividiendo entre $x - 1$ (coeficientes $1, 0, -3, 2$):

   | | $1$ | $0$ | $-3$ | $2$ |
   | --- | --- | --- | --- | --- |
   | $1$ | | $1$ | $1$ | $-2$ |
   | | $1$ | $1$ | $-2$ | $0$ |

   El cociente es $x^2 + x - 2 = (x - 1)(x + 2)$, así que

   $$
   x^3 - 3x + 2 = (x - 1)^2(x + 2)
   $$

3. **Denominador por agrupación**:

   $$
   x^3 - x^2 - x + 1 = x^2(x - 1) - (x - 1) = (x - 1)\left(x^2 - 1\right) = (x - 1)^2(x + 1)
   $$

4. **Simplificamos** $(x - 1)^2$, para $x \neq 1$:

   $$
   \frac{(x - 1)^2(x + 2)}{(x - 1)^2(x + 1)} = \frac{x + 2}{x + 1}
   $$

5. **Sustituimos**:

   $$
   \frac{1 + 2}{1 + 1} = \frac{3}{2}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 1} \frac{x^3 - 3x + 2}{x^3 - x^2 - x + 1} = \frac{3}{2}$
