---
titulo: "Límites laterales infinitos con potencia par"
tema: "limites"
seccion: "limites-laterales"
dificultad: "basico"
metodo: "Análisis del signo"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-7, 1]
  y: [-1, 10]
  curvas:
    - expr: "2/(x + 3)^2"
      etiqueta: 'f(x) = \dfrac{2}{(x + 3)^2}'
  segmentos:
    - de: [-3, -1]
      a: [-3, 10]
      estilo: "referencia"
  descripcion: "Cerca de x = −3 (asíntota punteada), 2/(x + 3)² crece sin límite por ambos lados."
---

## Enunciado

Calcula los límites laterales en $x = -3$ de

$$
f(x) = \frac{2}{(x + 3)^2}
$$

## Solución

1. **Tipo de expresión**: al sustituir $x = -3$ queda $\frac{2}{0}$, así que los laterales son infinitos; el signo lo decide el denominador.
2. **Signo del denominador**: $(x + 3)^2$ es un cuadrado, positivo para todo $x \neq -3$, **a ambos lados**.
3. **Laterales**: el cociente es positivo y crece sin cota por los dos lados:

   $$
   \lim_{x \to -3^-} \frac{2}{(x + 3)^2} = \lim_{x \to -3^+} \frac{2}{(x + 3)^2} = +\infty
   $$

4. **Interpretación**: se escribe $\lim_{x \to -3} f(x) = +\infty$. No es un número real: describe que la función crece sin cota, y $x = -3$ es una asíntota vertical. Con potencia par, ambos lados van al mismo infinito.

**Resultado final:** $\displaystyle \lim_{x \to -3^-} \frac{2}{(x + 3)^2} = \lim_{x \to -3^+} \frac{2}{(x + 3)^2} = +\infty$
