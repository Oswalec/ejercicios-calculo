---
titulo: "Diferencia de dos fracciones que crecen sin cota"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Suma de fracciones y análisis del signo"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \left(\frac{1}{x} - \frac{1}{x^2}\right)
$$

## Solución

1. **Tipo**: por la derecha, $\frac{1}{x} \to +\infty$ y $\frac{1}{x^2} \to +\infty$. La forma $\infty - \infty$ es indeterminada: hay que transformar.
2. **Restamos** con denominador común $x^2$:

   $$
   \frac{1}{x} - \frac{1}{x^2} = \frac{x}{x^2} - \frac{1}{x^2} = \frac{x - 1}{x^2}
   $$

3. **Ahora es del tipo $\frac{k}{0}$**: el numerador tiende a $-1 < 0$ y el denominador $x^2$ es positivo y tiende a $0$, por ambos lados.
4. **Cociente**: negativo entre positivo pequeño:

   $$
   \lim_{x \to 0} \frac{x - 1}{x^2} = -\infty
   $$

   Gana $-\frac{1}{x^2}$, porque crece más rápido que $\frac{1}{x}$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \left(\frac{1}{x} - \frac{1}{x^2}\right) = -\infty$
