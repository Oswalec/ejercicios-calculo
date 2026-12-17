---
titulo: "Indeterminación 1^∞ con un cociente de polinomios"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "avanzado"
metodo: "Logaritmo del límite y límite fundamental logarítmico"
orden: 6
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left(\frac{x + 1}{x - 2}\right)^{x}
$$

## Solución

1. **Tipo**: $\frac{x + 1}{x - 2} \to 1$ y el exponente $\to \infty$: indeterminación $1^{\infty}$.
2. **Método para potencias indeterminadas**: si la base es positiva, se escribe

   $$
   f(x)^{g(x)} = e^{\,g(x)\ln f(x)}
   $$

   y por la continuidad de la exponencial basta calcular el límite del exponente. Para $x > 2$ la base es positiva.
3. **Escribimos la base como $1 + u$**:

   $$
   \frac{x + 1}{x - 2} = 1 + \frac{3}{x - 2}, \qquad u = \frac{3}{x - 2} \to 0
   $$

4. **Reorganizamos el exponente** para usar $\frac{\ln(1 + u)}{u} \to 1$:

   $$
   x\ln(1 + u) = \frac{\ln(1 + u)}{u} \cdot ux = \frac{\ln(1 + u)}{u} \cdot \frac{3x}{x - 2}
   $$

5. **Límite de cada factor**:

   $$
   \frac{\ln(1 + u)}{u} \to 1, \qquad \frac{3x}{x - 2} = \frac{3}{1 - \frac{2}{x}} \to 3
   $$

   El exponente tiende a $3$, así que el límite es $e^{3}$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left(\frac{x + 1}{x - 2}\right)^{x} = e^{3}$
