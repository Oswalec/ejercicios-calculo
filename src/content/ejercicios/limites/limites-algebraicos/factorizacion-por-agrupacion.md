---
titulo: "Factores repetidos en numerador y denominador"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "avanzado"
metodo: "Factorización por agrupación y trinomio cuadrado perfecto"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 2} \frac{x^3 - 2x^2 - 4x + 8}{x^4 - 8x^2 + 16}
$$

## Solución

1. **Sustitución directa**: numerador $8 - 8 - 8 + 8 = 0$ y denominador $16 - 32 + 16 = 0$. Es $\frac{0}{0}$.
2. **Numerador por agrupación**:

   $$
   x^3 - 2x^2 - 4x + 8 = x^2(x - 2) - 4(x - 2) = (x - 2)\left(x^2 - 4\right) = (x - 2)^2(x + 2)
   $$

3. **Denominador**: es un trinomio cuadrado perfecto en $x^2$:

   $$
   x^4 - 8x^2 + 16 = \left(x^2 - 4\right)^2 = (x - 2)^2(x + 2)^2
   $$

4. **Simplificamos** para $x$ cerca de $2$, con $x \neq 2$:

   $$
   \frac{(x - 2)^2(x + 2)}{(x - 2)^2(x + 2)^2} = \frac{1}{x + 2}
   $$

5. **Sustituimos**:

   $$
   \frac{1}{2 + 2} = \frac{1}{4}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 2} \frac{x^3 - 2x^2 - 4x + 8}{x^4 - 8x^2 + 16} = \frac{1}{4}$
