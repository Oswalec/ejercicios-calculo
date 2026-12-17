---
titulo: "Rango de una cuadrática que abre hacia abajo"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Completación de cuadrados"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 5]
  y: [-8, 7]
  curvas:
    - expr: "-2x^2 + 8x - 3"
      etiqueta: 'f(x) = -2x^2 + 8x - 3'
    - expr: "5"
      etiqueta: 'y = 5'
      estilo: "referencia"
  puntos:
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
  descripcion: "La parábola −2x² + 8x − 3 abre hacia abajo con vértice (2, 5): ningún valor supera 5, así que el rango es (−∞, 5]."
---

## Enunciado

Halla el rango de

$$
f(x) = -2x^2 + 8x - 3
$$

## Solución

1. **Sacamos factor** $-2$ de los términos con $x$:

   $$
   f(x) = -2\left(x^2 - 4x\right) - 3
   $$

2. **Completamos cuadrados** dentro del paréntesis, $x^2 - 4x = (x - 2)^2 - 4$:

   $$
   f(x) = -2\left[(x - 2)^2 - 4\right] - 3 = -2(x - 2)^2 + 5
   $$

3. **Acotamos**: como $-2(x - 2)^2 \le 0$, se cumple $f(x) \le 5$, con igualdad en $x = 2$. El vértice es $(2, 5)$, un máximo, porque la parábola abre hacia abajo.
4. **Todo $y \le 5$ se alcanza**: $(x - 2)^2 = \frac{5 - y}{2}$ tiene solución cuando $5 - y \ge 0$.

**Resultado final:** $\operatorname{Ran} f = (-\infty, 5]$
