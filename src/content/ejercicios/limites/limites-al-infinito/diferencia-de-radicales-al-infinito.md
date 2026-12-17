---
titulo: "Diferencia de dos radicales al infinito"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "Racionalización con el conjugado y división por x"
orden: 6
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left(\sqrt{x^2 + 3x} - \sqrt{x^2 - x}\right)
$$

## Solución

1. **Tipo**: ambos radicales tienden a $\infty$: indeterminación $\infty - \infty$.
2. **Conjugado**: multiplicamos y dividimos por $\sqrt{x^2 + 3x} + \sqrt{x^2 - x}$:

   $$
   \frac{\left(x^2 + 3x\right) - \left(x^2 - x\right)}{\sqrt{x^2 + 3x} + \sqrt{x^2 - x}} = \frac{4x}{\sqrt{x^2 + 3x} + \sqrt{x^2 - x}}
   $$

3. **Sacamos $x$ de las raíces** (para $x > 0$):

   $$
   \sqrt{x^2 + 3x} = x\sqrt{1 + \frac{3}{x}}, \qquad \sqrt{x^2 - x} = x\sqrt{1 - \frac{1}{x}}
   $$

4. **Simplificamos** $x$:

   $$
   \frac{4}{\sqrt{1 + \frac{3}{x}} + \sqrt{1 - \frac{1}{x}}}
   $$

5. **Pasamos al límite**:

   $$
   \frac{4}{1 + 1} = 2
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left(\sqrt{x^2 + 3x} - \sqrt{x^2 - x}\right) = 2$
