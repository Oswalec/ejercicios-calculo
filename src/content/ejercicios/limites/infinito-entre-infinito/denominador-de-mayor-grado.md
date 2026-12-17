---
titulo: "∞/∞ con el denominador de mayor grado"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "basico"
metodo: "División por la mayor potencia de x"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{x^2 + 1}{x^3 - x}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. Grados: numerador $2$, denominador $3$.
2. **Dividimos** entre $x^3$:

   $$
   \frac{x^2 + 1}{x^3 - x} = \frac{\frac{1}{x} + \frac{1}{x^3}}{1 - \frac{1}{x^2}}
   $$

3. **Pasamos al límite**:

   $$
   \frac{0 + 0}{1 - 0} = 0
   $$

4. **Regla**: si el denominador tiene mayor grado, el límite es $0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{x^2 + 1}{x^3 - x} = 0$
