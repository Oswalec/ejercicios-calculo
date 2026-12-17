---
titulo: "∞/∞ con el numerador de mayor grado"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "intermedio"
metodo: "División por la mayor potencia del denominador"
orden: 4
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{x^4 - 2}{3x^3 + x}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. Grados: numerador $4$, denominador $3$.
2. **Dividimos** entre $x^3$:

   $$
   \frac{x^4 - 2}{3x^3 + x} = \frac{x - \frac{2}{x^3}}{3 + \frac{1}{x^2}}
   $$

3. **Cada parte**:

   $$
   x - \frac{2}{x^3} \to +\infty, \qquad 3 + \frac{1}{x^2} \to 3 > 0
   $$

4. **Cociente**: $\frac{+\infty}{3} = +\infty$. Regla: si el numerador tiene mayor grado, el límite es infinito, con el signo del término dominante $\frac{x^4}{3x^3} = \frac{x}{3}$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{x^4 - 2}{3x^3 + x} = +\infty$
