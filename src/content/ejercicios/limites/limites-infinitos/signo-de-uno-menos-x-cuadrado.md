---
titulo: "Signo del denominador 1 − x²"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Análisis del signo de cada factor del denominador"
orden: 4
---

## Enunciado

Calcula los límites laterales en $x = 1$ de

$$
f(x) = \frac{x}{1 - x^2}
$$

## Solución

1. **Tipo de expresión**: al sustituir queda $\frac{k}{0}$ con $k \neq 0$. No es indeterminación: el límite es infinito, y su **signo** lo deciden los signos del numerador y del denominador. Aquí queda $\frac{1}{0}$.
2. **Factorizamos**: $1 - x^2 = (1 - x)(1 + x)$. Cerca de $1$, $1 + x \to 2 > 0$ y el numerador tiende a $1 > 0$; el signo lo decide $1 - x$.
3. **Tabla de signos**:

   | Lado | $x$ | $1 - x$ | $1 + x$ | Cociente | Límite |
   | --- | --- | --- | --- | --- | --- |
   | $x \to 1^-$ | $+$ | $+$ | $+$ | $+$ | $+\infty$ |
   | $x \to 1^+$ | $+$ | $-$ | $+$ | $-$ | $-\infty$ |

4. **Cuidado**: el factor es $1 - x$, no $x - 1$; su signo es el opuesto, y por eso los resultados quedan «al revés» de lo habitual.

**Resultado final:** $\displaystyle \lim_{x \to 1^-} \frac{x}{1 - x^2} = +\infty$ y $\displaystyle \lim_{x \to 1^+} \frac{x}{1 - x^2} = -\infty$
