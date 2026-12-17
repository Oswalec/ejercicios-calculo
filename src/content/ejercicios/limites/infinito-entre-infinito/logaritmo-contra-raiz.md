---
titulo: "Crecimiento del logaritmo frente a la raíz cuadrada"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "avanzado"
metodo: "Cambio de variable y teorema del encaje"
orden: 8
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{\ln x}{\sqrt{x}}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. Vamos a ver que la raíz crece más rápido que el logaritmo.
2. **Cambio de variable**: $t = \frac{\ln x}{2}$, es decir, $x = e^{2t}$. Cuando $x \to \infty$, $t \to \infty$, y

   $$
   \sqrt{x} = e^{t}, \quad \ln x = 2t \implies \frac{\ln x}{\sqrt{x}} = \frac{2t}{e^{t}}
   $$

3. **Desigualdad auxiliar**: para $t > 0$, $e^{t} > \frac{t^2}{2}$. Se prueba con $g(t) = e^{t} - 1 - t - \frac{t^2}{2}$: vale $0$ en $t = 0$ y $g'(t) = e^{t} - 1 - t > 0$ para $t > 0$, así que $g$ crece y es positiva.
4. **Acotamos**:

   $$
   0 < \frac{2t}{e^{t}} < \frac{2t}{t^2/2} = \frac{4}{t} \xrightarrow[t \to \infty]{} 0
   $$

5. **Teorema del encaje**: $\frac{2t}{e^{t}} \to 0$, así que el límite pedido es $0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{\ln x}{\sqrt{x}} = 0$
