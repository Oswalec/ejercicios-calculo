---
titulo: "Límites laterales infinitos con diferencia de cuadrados"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "basico"
metodo: "Análisis del signo de cada factor del denominador"
orden: 2
---

## Enunciado

Calcula los límites laterales en $x = 2$ de

$$
f(x) = \frac{x^2 + 1}{x^2 - 4}
$$

## Solución

1. **Tipo de expresión**: al sustituir queda $\frac{k}{0}$ con $k \neq 0$. No es indeterminación: el límite es infinito, y su **signo** lo deciden los signos del numerador y del denominador. Aquí queda $\frac{5}{0}$.
2. **Factorizamos** el denominador: $x^2 - 4 = (x - 2)(x + 2)$. Cerca de $2$, $x + 2 \to 4 > 0$; el signo lo decide $x - 2$.
3. **Tabla de signos** cerca de $x = 2$:

   | Lado | $x^2 + 1$ | $x - 2$ | $x + 2$ | Cociente | Límite |
   | --- | --- | --- | --- | --- | --- |
   | $x \to 2^-$ | $+$ | $-$ | $+$ | $-$ | $-\infty$ |
   | $x \to 2^+$ | $+$ | $+$ | $+$ | $+$ | $+\infty$ |

**Resultado final:** $\displaystyle \lim_{x \to 2^-} f(x) = -\infty$ y $\displaystyle \lim_{x \to 2^+} f(x) = +\infty$
