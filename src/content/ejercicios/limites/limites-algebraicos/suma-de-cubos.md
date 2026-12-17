---
titulo: "Indeterminación 0/0 con suma de cubos"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "basico"
metodo: "Factorización por suma de cubos"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to -1} \frac{x^3 + 1}{x + 1}
$$

## Solución

1. **Sustitución directa**: numerador $-1 + 1 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Fórmula** de la suma de cubos:

   $$
   a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)
   $$

3. **Aplicamos** con $a = x$, $b = 1$:

   $$
   x^3 + 1 = (x + 1)\left(x^2 - x + 1\right)
   $$

4. **Simplificamos** para $x \neq -1$:

   $$
   \frac{(x + 1)\left(x^2 - x + 1\right)}{x + 1} = x^2 - x + 1
   $$

5. **Sustituimos**:

   $$
   (-1)^2 - (-1) + 1 = 1 + 1 + 1 = 3
   $$

**Resultado final:** $\displaystyle \lim_{x \to -1} \frac{x^3 + 1}{x + 1} = 3$
