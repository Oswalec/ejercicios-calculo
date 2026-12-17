---
titulo: "Estimación de un límite con una tabla de valores"
tema: "limites"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Tabla de valores y confirmación algebraica"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1, 4]
  y: [-2, 30]
  curvas:
    - expr: "x^2 + 2x + 4"
      etiqueta: 'y = \dfrac{x^3 - 8}{x - 2}'
  puntos:
    - x: 2
      y: 12
      etiqueta: '(2, 12)'
      abierto: true
  descripcion: "Para x ≠ 2, el cociente es x² + 2x + 4: su gráfica es una parábola con un hueco en (2, 12), y los valores se acercan a 12."
---

## Enunciado

Estima con una tabla de valores y luego calcula de forma exacta:

$$
\lim_{x \to 2} \frac{x^3 - 8}{x - 2}
$$

## Solución

1. **Observación**: la función no está definida en $x = 2$ (el denominador se anula), pero el límite solo depende de los valores **cercanos** a $2$, con $x \neq 2$.
2. **Tabla de valores** a ambos lados de $2$:

   | $x$ | $1.9$ | $1.99$ | $1.999$ | $2.001$ | $2.01$ | $2.1$ |
   | --- | --- | --- | --- | --- | --- | --- |
   | $f(x)$ | $11.41$ | $11.9401$ | $11.994001$ | $12.006001$ | $12.0601$ | $12.61$ |

3. **Estimación**: los valores se acercan a $12$ por ambos lados. Una tabla no es una prueba, así que lo confirmamos algebraicamente.
4. **Factorizamos** la diferencia de cubos, $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$:

   $$
   \frac{x^3 - 8}{x - 2} = \frac{(x - 2)\left(x^2 + 2x + 4\right)}{x - 2} = x^2 + 2x + 4, \qquad x \neq 2
   $$

5. **Sustituimos** en el polinomio, que es continuo:

   $$
   \lim_{x \to 2} \left(x^2 + 2x + 4\right) = 4 + 4 + 4 = 12
   $$

   Coincide con la estimación.

**Resultado final:** $\displaystyle \lim_{x \to 2} \frac{x^3 - 8}{x - 2} = 12$
