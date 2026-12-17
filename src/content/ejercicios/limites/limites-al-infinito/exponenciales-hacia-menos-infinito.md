---
titulo: "Cociente de exponenciales cuando x tiende a −∞"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "Comportamiento de e^x cuando x → −∞"
orden: 9
---

## Enunciado

Calcula el siguiente límite y compáralo con el de $x \to +\infty$ de la misma función:

$$
\lim_{x \to -\infty} \frac{3e^{x} + 2}{e^{x} - 1}
$$

## Solución

1. **Clave**: cuando $x \to -\infty$, $e^{x} \to 0$. A diferencia del caso $x \to +\infty$, ahora **no** hay indeterminación.
2. **Límite de cada parte**:

   $$
   3e^{x} + 2 \to 3 \cdot 0 + 2 = 2, \qquad e^{x} - 1 \to 0 - 1 = -1
   $$

3. **Propiedad del cociente** (el denominador no tiende a $0$):

   $$
   \frac{2}{-1} = -2
   $$

4. **Comparación**:

   | Dirección | Límite | Asíntota horizontal |
   | --- | --- | --- |
   | $x \to +\infty$ | $3$ | $y = 3$ |
   | $x \to -\infty$ | $-2$ | $y = -2$ |

   La misma función tiene dos asíntotas horizontales distintas.

**Resultado final:** $\displaystyle \lim_{x \to -\infty} \frac{3e^{x} + 2}{e^{x} - 1} = -2$
