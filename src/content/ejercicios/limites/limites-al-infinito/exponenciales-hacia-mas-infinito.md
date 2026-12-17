---
titulo: "Cociente de exponenciales cuando x tiende a +∞"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "basico"
metodo: "División por la exponencial dominante"
orden: 8
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{3e^{x} + 2}{e^{x} - 1}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$.
2. **Dividimos** numerador y denominador entre $e^{x}$, el término dominante:

   $$
   \frac{3e^{x} + 2}{e^{x} - 1} = \frac{3 + 2e^{-x}}{1 - e^{-x}}
   $$

3. **Pasamos al límite**: cuando $x \to \infty$, $e^{-x} \to 0$:

   $$
   \frac{3 + 0}{1 - 0} = 3
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{3e^{x} + 2}{e^{x} - 1} = 3$
