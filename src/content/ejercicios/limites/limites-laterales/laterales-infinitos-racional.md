---
titulo: "Límites laterales infinitos de una función racional"
tema: "limites"
seccion: "limites-laterales"
dificultad: "intermedio"
metodo: "Análisis del signo"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-5, 7]
  y: [-10, 10]
  curvas:
    - expr: "(x + 2)/(x - 1)"
      etiqueta: 'f(x) = \dfrac{x + 2}{x - 1}'
    - expr: "1"
      estilo: "referencia"
  segmentos:
    - de: [1, -10]
      a: [1, 10]
      estilo: "referencia"
  descripcion: "En x = 1 (asíntota vertical punteada), (x + 2)/(x − 1) baja a −∞ por la izquierda y sube a +∞ por la derecha."
---

## Enunciado

Calcula los límites laterales en $x = 1$ de

$$
f(x) = \frac{x + 2}{x - 1}
$$

## Solución

1. **Tipo de expresión**: al sustituir $x = 1$ queda $\frac{3}{0}$ (numerador distinto de cero, denominador cero). Los laterales son infinitos y su **signo** lo decide el denominador.
2. **Tabla de signos** cerca de $x = 1$:

   | Lado | $x + 2$ | $x - 1$ | Cociente | Límite |
   | --- | --- | --- | --- | --- |
   | $x \to 1^-$ | $\to 3 > 0$ | $\to 0^-$ | negativo | $-\infty$ |
   | $x \to 1^+$ | $\to 3 > 0$ | $\to 0^+$ | positivo | $+\infty$ |

3. **Conclusión**: los laterales son distintos, así que $\lim_{x \to 1} f(x)$ no existe; la recta $x = 1$ es una asíntota vertical.

**Resultado final:** $\displaystyle \lim_{x \to 1^-} \frac{x + 2}{x - 1} = -\infty$ y $\displaystyle \lim_{x \to 1^+} \frac{x + 2}{x - 1} = +\infty$
