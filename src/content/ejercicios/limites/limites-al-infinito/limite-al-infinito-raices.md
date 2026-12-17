---
titulo: "Límite al infinito con raíz: forma infinito menos infinito"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "Racionalización con el conjugado"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right)
$$

## Solución

1. **Tipo**: ambos términos tienden a $\infty$: indeterminación $\infty - \infty$.
2. **Conjugado**: multiplicamos y dividimos por $\sqrt{x^2 + 6x} + x$:

   $$
   \frac{\left(x^2 + 6x\right) - x^2}{\sqrt{x^2 + 6x} + x} = \frac{6x}{\sqrt{x^2 + 6x} + x}
   $$

3. **Sacamos $x$ de la raíz** (para $x > 0$, $\sqrt{x^2} = x$):

   $$
   \sqrt{x^2 + 6x} = x\sqrt{1 + \frac{6}{x}}
   $$

4. **Dividimos** entre $x$:

   $$
   \frac{6x}{x\sqrt{1 + \frac{6}{x}} + x} = \frac{6}{\sqrt{1 + \frac{6}{x}} + 1}
   $$

5. **Pasamos al límite** ($\frac{6}{x} \to 0$):

   $$
   \frac{6}{\sqrt{1} + 1} = 3
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right) = 3$
