---
titulo: "Indeterminación ∞^0: el límite de x^(1/x)"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "avanzado"
metodo: "Logaritmo del límite, cambio de variable y teorema del encaje"
orden: 9
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} x^{1/x}
$$

## Solución

1. **Tipo**: la base tiende a $\infty$ y el exponente a $0$: indeterminación $\infty^{0}$.
2. **Método para potencias indeterminadas**: si la base es positiva, se escribe

   $$
   f(x)^{g(x)} = e^{\,g(x)\ln f(x)}
   $$

   y por la continuidad de la exponencial basta calcular el límite del exponente. Aquí $x^{1/x} = e^{\ln x/x}$, así que basta calcular $\lim_{x \to \infty} \frac{\ln x}{x}$.
3. **Cambio de variable**: $t = \ln x$, es decir, $x = e^{t}$. Cuando $x \to \infty$, $t \to \infty$, y

   $$
   \frac{\ln x}{x} = \frac{t}{e^{t}}
   $$

4. **Desigualdad auxiliar**: para $t > 0$, $e^{t} > \frac{t^2}{2}$. La función $h(t) = e^{t} - 1 - t - \frac{t^2}{2}$ vale $0$ en $t = 0$ y $h'(t) = e^{t} - 1 - t > 0$ para $t > 0$, así que $h$ crece y es positiva.
5. **Encaje**:

   $$
   0 < \frac{t}{e^{t}} < \frac{2}{t} \xrightarrow[t \to \infty]{} 0
   $$

6. **Resultado**: el exponente tiende a $0$, así que $\lim_{x \to \infty} x^{1/x} = e^{0} = 1$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} x^{1/x} = 1$
