---
titulo: "Indeterminación 0/0 con trinomios"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "basico"
metodo: "Factorización de trinomios"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}
$$

## Solución

1. **Sustitución directa**: numerador $4 - 10 + 6 = 0$ y denominador $4 - 4 = 0$. Es $\frac{0}{0}$, así que $x - 2$ es factor de ambos.
2. **Factorizamos el numerador**: dos números de producto $6$ y suma $-5$, que son $-2$ y $-3$:

   $$
   x^2 - 5x + 6 = (x - 2)(x - 3)
   $$

3. **Factorizamos el denominador** (diferencia de cuadrados):

   $$
   x^2 - 4 = (x - 2)(x + 2)
   $$

4. **Simplificamos** el factor común, para $x \neq 2$:

   $$
   \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \frac{x - 3}{x + 2}
   $$

5. **Sustituimos**:

   $$
   \frac{2 - 3}{2 + 2} = -\frac{1}{4}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4} = -\frac{1}{4}$
