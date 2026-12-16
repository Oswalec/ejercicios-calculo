---
titulo: "Evaluación de una función definida por partes"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "basico"
metodo: "Selección del tramo según el valor de x"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-3.5, 5]
  y: [-2, 11]
  curvas:
    - expr: "x^2 + 1"
      etiqueta: 'f(x)'
      desde: -3.5
      hasta: 0
    - expr: "3"
      estilo: "principal"
      desde: 0
      hasta: 2
    - expr: "7 - 2x"
      estilo: "principal"
      desde: 2
      hasta: 5
  puntos:
    - x: 0
      y: 1
      abierto: true
    - x: -3
      y: 10
      etiqueta: '(−3, 10)'
    - x: 0
      y: 3
      etiqueta: '(0, 3)'
    - x: 2
      y: 3
      etiqueta: '(2, 3)'
    - x: 4
      y: -1
      etiqueta: '(4, −1)'
  descripcion: "Tres tramos: la parábola x² + 1 (x < 0), la constante 3 en [0, 2] y la recta 7 − 2x (x > 2); los puntos marcados son los valores pedidos."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} x^2 + 1, & x < 0 \\ 3, & 0 \le x \le 2 \\ 7 - 2x, & x > 2 \end{cases}
$$

Calcula $f(-3)$, $f(0)$, $f(2)$ y $f(4)$.

## Solución

1. Para cada valor se elige el tramo cuya condición cumple $x$, y solo ese.
2. $x = -3 < 0$: primer tramo, $f(-3) = 9 + 1 = 10$.
3. $x = 0$ cumple $0 \le x \le 2$: segundo tramo, $f(0) = 3$. Lo mismo para $x = 2$: $f(2) = 3$.
4. $x = 4 > 2$: tercer tramo, $f(4) = 7 - 8 = -1$.

**Resultado final:** $f(-3) = 10$, $f(0) = 3$, $f(2) = 3$, $f(4) = -1$.
