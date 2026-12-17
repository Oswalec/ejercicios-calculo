---
titulo: "∞/∞ de igual grado cuando x tiende a −∞"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "basico"
metodo: "División por la mayor potencia de x"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to -\infty} \frac{5x^2 + 1}{1 - 3x^2}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. (El numerador va a $+\infty$ y el denominador a $-\infty$.)
2. **Dividimos** entre $x^2$:

   $$
   \frac{5x^2 + 1}{1 - 3x^2} = \frac{5 + \frac{1}{x^2}}{\frac{1}{x^2} - 3}
   $$

3. **Pasamos al límite**: $\frac{1}{x^2} \to 0$ también cuando $x \to -\infty$:

   $$
   \frac{5 + 0}{0 - 3} = -\frac{5}{3}
   $$

4. **Comprobación** con la regla de grados iguales: cociente de coeficientes principales, $\frac{5}{-3}$.

**Resultado final:** $\displaystyle \lim_{x \to -\infty} \frac{5x^2 + 1}{1 - 3x^2} = -\frac{5}{3}$
