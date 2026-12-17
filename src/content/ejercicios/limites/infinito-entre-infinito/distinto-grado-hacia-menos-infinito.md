---
titulo: "∞/∞ de distinto grado cuando x tiende a −∞"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "intermedio"
metodo: "División por la mayor potencia del denominador y análisis del signo"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to -\infty} \frac{2x^3 + x}{x^2 - 1}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. (El numerador va a $-\infty$ y el denominador a $+\infty$.)
2. **Dividimos** entre $x^2$:

   $$
   \frac{2x^3 + x}{x^2 - 1} = \frac{2x + \frac{1}{x}}{1 - \frac{1}{x^2}}
   $$

3. **Cada parte** cuando $x \to -\infty$:

   $$
   2x + \frac{1}{x} \to -\infty, \qquad 1 - \frac{1}{x^2} \to 1 > 0
   $$

4. **Cociente**: $-\infty$. El signo lo da el término dominante $\frac{2x^3}{x^2} = 2x$, negativo para $x < 0$.

**Resultado final:** $\displaystyle \lim_{x \to -\infty} \frac{2x^3 + x}{x^2 - 1} = -\infty$
