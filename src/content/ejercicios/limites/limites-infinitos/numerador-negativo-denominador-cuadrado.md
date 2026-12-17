---
titulo: "Numerador negativo sobre un cuadrado que se anula"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "basico"
metodo: "Análisis del signo"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 8]
  y: [-15, 3]
  curvas:
    - expr: "(x - 5)/(x - 3)^2"
      etiqueta: 'f(x) = \dfrac{x - 5}{(x - 3)^2}'
  segmentos:
    - de: [3, -15]
      a: [3, 3]
      estilo: "referencia"
  descripcion: "Cerca de x = 3 el numerador es negativo y el denominador positivo y pequeño: la función cae a −∞ por ambos lados."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 3} \frac{x - 5}{(x - 3)^2}
$$

## Solución

1. **Tipo de expresión**: al sustituir queda $\frac{k}{0}$ con $k \neq 0$. No es indeterminación: el límite es infinito, y su **signo** lo deciden los signos del numerador y del denominador. Aquí queda $\frac{-2}{0}$.
2. **Signo del denominador**: $(x - 3)^2$ es un cuadrado, positivo a ambos lados de $3$, y tiende a $0$.
3. **Signo del numerador**: tiende a $-2 < 0$.
4. **Cociente**: negativo entre positivo pequeño da un número negativo cada vez más grande en valor absoluto, por los dos lados:

   $$
   \lim_{x \to 3^-} \frac{x - 5}{(x - 3)^2} = \lim_{x \to 3^+} \frac{x - 5}{(x - 3)^2} = -\infty
   $$

   Como ambos lados coinciden, se escribe directamente el límite bilateral.

**Resultado final:** $\displaystyle \lim_{x \to 3} \frac{x - 5}{(x - 3)^2} = -\infty$
