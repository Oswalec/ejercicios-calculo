---
titulo: "Diferencia de cuadrados aplicada dos veces"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "intermedio"
metodo: "Diferencia de cuadrados"
orden: 7
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 3} \frac{x^4 - 81}{x - 3}
$$

## Solución

1. **Sustitución directa**: numerador $81 - 81 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Primera diferencia de cuadrados** ($x^4 = (x^2)^2$ y $81 = 9^2$):

   $$
   x^4 - 81 = \left(x^2 - 9\right)\left(x^2 + 9\right)
   $$

3. **Segunda diferencia de cuadrados**:

   $$
   x^2 - 9 = (x - 3)(x + 3) \implies x^4 - 81 = (x - 3)(x + 3)\left(x^2 + 9\right)
   $$

4. **Simplificamos** para $x \neq 3$:

   $$
   \frac{(x - 3)(x + 3)\left(x^2 + 9\right)}{x - 3} = (x + 3)\left(x^2 + 9\right)
   $$

5. **Sustituimos**:

   $$
   (3 + 3)(9 + 9) = 6 \cdot 18 = 108
   $$

**Resultado final:** $\displaystyle \lim_{x \to 3} \frac{x^4 - 81}{x - 3} = 108$
