---
titulo: "∞/∞ con polinomios de igual grado"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "basico"
metodo: "División por la mayor potencia de x"
orden: 1
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{4x^3 - x + 7}{2x^3 + 5x^2}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. Ambos polinomios son de grado $3$.
2. **Dividimos** numerador y denominador entre $x^3$:

   $$
   \frac{4x^3 - x + 7}{2x^3 + 5x^2} = \frac{4 - \frac{1}{x^2} + \frac{7}{x^3}}{2 + \frac{5}{x}}
   $$

3. **Pasamos al límite** (cada $\frac{c}{x^n} \to 0$):

   $$
   \frac{4 - 0 + 0}{2 + 0} = 2
   $$

4. **Regla**: con grados iguales, el resultado es el cociente de los coeficientes principales, $\frac{4}{2}$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{4x^3 - x + 7}{2x^3 + 5x^2} = 2$
