---
titulo: "Comportamiento alrededor de dos asíntotas verticales"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "avanzado"
metodo: "Análisis del signo de cada factor del denominador"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-8, 8]
  y: [-10, 10]
  curvas:
    - expr: "2x^2/(x^2 - 9)"
      etiqueta: 'f(x) = \dfrac{2x^2}{x^2 - 9}'
    - expr: "2"
      estilo: "referencia"
  segmentos:
    - de: [-3, -10]
      a: [-3, 10]
      estilo: "referencia"
    - de: [3, -10]
      a: [3, 10]
      estilo: "referencia"
  descripcion: "f(x) = 2x²/(x² − 9) tiene asíntotas verticales en x = −3 y x = 3, y se acerca a y = 2 cuando |x| crece."
---

## Enunciado

Sea

$$
f(x) = \frac{2x^2}{x^2 - 9}
$$

Calcula los cuatro límites laterales en $x = 3$ y en $x = -3$.

## Solución

1. **Tipo de expresión**: al sustituir queda $\frac{k}{0}$ con $k \neq 0$. No es indeterminación: el límite es infinito, y su **signo** lo deciden los signos del numerador y del denominador. El denominador $(x - 3)(x + 3)$ se anula en $x = \pm 3$, y en ambos puntos el numerador vale $2 \cdot 9 = 18 > 0$. El signo lo da el denominador.
2. **Tabla de signos** del denominador:

   | Lado | $x - 3$ | $x + 3$ | $(x - 3)(x + 3)$ | Límite |
   | --- | --- | --- | --- | --- |
   | $x \to -3^-$ | $-$ | $-$ | $+$ | $+\infty$ |
   | $x \to -3^+$ | $-$ | $+$ | $-$ | $-\infty$ |
   | $x \to 3^-$ | $-$ | $+$ | $-$ | $-\infty$ |
   | $x \to 3^+$ | $+$ | $+$ | $+$ | $+\infty$ |

3. **Conclusión**: $x = 3$ y $x = -3$ son asíntotas verticales.
4. **Comprobación por simetría**: $f$ es par, así que lo que pasa a la derecha de $3$ se repite a la izquierda de $-3$, y viceversa.

**Resultado final:** $\displaystyle \lim_{x \to 3^-} f = -\infty$, $\displaystyle \lim_{x \to 3^+} f = +\infty$, $\displaystyle \lim_{x \to -3^-} f = +\infty$, $\displaystyle \lim_{x \to -3^+} f = -\infty$
