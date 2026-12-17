---
titulo: "Indeterminación 0/0 con un cociente notable"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "intermedio"
metodo: "Cociente notable"
orden: 8
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 1} \frac{x^5 - 1}{x - 1}
$$

## Solución

1. **Sustitución directa**: numerador $1 - 1 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Cociente notable**:

   $$
   x^n - 1 = (x - 1)\left(x^{n-1} + x^{n-2} + \cdots + x + 1\right)
   $$

3. **Aplicamos** con $n = 5$:

   $$
   x^5 - 1 = (x - 1)\left(x^4 + x^3 + x^2 + x + 1\right)
   $$

   (Al multiplicar, los términos intermedios se cancelan y queda $x^5 - 1$.)
4. **Simplificamos** para $x \neq 1$:

   $$
   \frac{x^5 - 1}{x - 1} = x^4 + x^3 + x^2 + x + 1
   $$

5. **Sustituimos**: $1 + 1 + 1 + 1 + 1 = 5$. En general, este límite vale $n$.

**Resultado final:** $\displaystyle \lim_{x \to 1} \frac{x^5 - 1}{x - 1} = 5$
