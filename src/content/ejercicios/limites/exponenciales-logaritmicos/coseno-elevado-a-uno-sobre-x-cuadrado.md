---
titulo: "Indeterminación 1^∞ con coseno"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "avanzado"
metodo: "Logaritmo del límite y límites fundamentales"
orden: 7
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} (\cos x)^{1/x^2}
$$

## Solución

1. **Tipo**: $\cos x \to 1$ y $\frac{1}{x^2} \to \infty$: indeterminación $1^{\infty}$.
2. **Método para potencias indeterminadas**: si la base es positiva, se escribe

   $$
   f(x)^{g(x)} = e^{\,g(x)\ln f(x)}
   $$

   y por la continuidad de la exponencial basta calcular el límite del exponente. Cerca de $0$, $\cos x > 0$, y el exponente es $\frac{\ln(\cos x)}{x^2}$.
3. **Escribimos la base como $1 + u$**, con $u = \cos x - 1 \to 0$:

   $$
   \frac{\ln(\cos x)}{x^2} = \frac{\ln(1 + u)}{u} \cdot \frac{\cos x - 1}{x^2}
   $$

4. **Límite de cada factor**:
   - $\frac{\ln(1 + u)}{u} \to 1$ (límite fundamental logarítmico).
   - Multiplicando por $1 + \cos x$:

     $$
     \frac{\cos x - 1}{x^2} = -\left(\frac{\operatorname{sen} x}{x}\right)^2 \cdot \frac{1}{1 + \cos x} \to -1 \cdot \frac{1}{2} = -\frac{1}{2}
     $$

5. **Resultado**: el exponente tiende a $-\frac{1}{2}$, así que el límite es

   $$
   e^{-1/2} = \frac{1}{\sqrt{e}}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} (\cos x)^{1/x^2} = e^{-1/2} = \frac{1}{\sqrt{e}}$
