---
titulo: "Indeterminación 0^0: el límite de x^x"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "avanzado"
metodo: "Logaritmo del límite, cambio de variable y teorema del encaje"
orden: 8
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0^+} x^{x}
$$

## Solución

1. **Tipo**: base y exponente tienden a $0$: indeterminación $0^{0}$.
2. **Método para potencias indeterminadas**: si la base es positiva, se escribe

   $$
   f(x)^{g(x)} = e^{\,g(x)\ln f(x)}
   $$

   y por la continuidad de la exponencial basta calcular el límite del exponente. Aquí $x^{x} = e^{\,x\ln x}$, así que basta calcular $\lim_{x \to 0^+} x\ln x$.
3. **Cambio de variable**: $t = -\ln x$, es decir, $x = e^{-t}$. Cuando $x \to 0^+$, $t \to +\infty$, y

   $$
   x\ln x = e^{-t}(-t) = -\frac{t}{e^{t}}
   $$

4. **Desigualdad auxiliar**: para $t > 0$, $e^{t} > \frac{t^2}{2}$. La función $h(t) = e^{t} - 1 - t - \frac{t^2}{2}$ vale $0$ en $t = 0$ y $h'(t) = e^{t} - 1 - t > 0$ para $t > 0$, así que $h$ crece y es positiva.
5. **Encaje**: para $t > 0$,

   $$
   0 < \frac{t}{e^{t}} < \frac{t}{t^2/2} = \frac{2}{t} \xrightarrow[t \to \infty]{} 0
   $$

   Así $\frac{t}{e^{t}} \to 0$ y $x\ln x \to 0$.
6. **Resultado**: $\lim_{x \to 0^+} x^{x} = e^{0} = 1$.

**Resultado final:** $\displaystyle \lim_{x \to 0^+} x^{x} = 1$
