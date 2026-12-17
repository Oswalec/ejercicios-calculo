---
titulo: "Límite fundamental exponencial con argumento 3x"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "basico"
metodo: "Límite fundamental (e^u − 1)/u"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{e^{3x} - 1}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{1 - 1}{0} = \frac{0}{0}$.
2. **Límite fundamental exponencial**:

   $$
   \lim_{u \to 0} \frac{e^{u} - 1}{u} = 1
   $$

   El denominador debe ser el **mismo** exponente $u$.
3. **Ajustamos**: el exponente es $3x$, así que multiplicamos y dividimos por $3$:

   $$
   \frac{e^{3x} - 1}{x} = 3 \cdot \frac{e^{3x} - 1}{3x}
   $$

4. **Aplicamos** con $u = 3x \to 0$: $3 \cdot 1 = 3$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{e^{3x} - 1}{x} = 3$
