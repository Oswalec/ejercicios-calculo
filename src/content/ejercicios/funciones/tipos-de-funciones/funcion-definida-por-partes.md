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

1. **Regla**: para cada valor se elige el tramo cuya condición cumple $x$, y **solo** ese.
2. **Evaluaciones**:

   | $x$ | Condición que cumple | Tramo | $f(x)$ |
   | --- | --- | --- | --- |
   | $-3$ | $x < 0$ | $x^2 + 1$ | $9 + 1 = 10$ |
   | $0$ | $0 \le x \le 2$ | $3$ | $3$ |
   | $2$ | $0 \le x \le 2$ | $3$ | $3$ |
   | $4$ | $x > 2$ | $7 - 2x$ | $7 - 8 = -1$ |

3. **Atención en los bordes**: $x = 0$ y $x = 2$ pertenecen al tramo del medio, porque sus desigualdades son $\le$.

**Resultado final:** $f(-3) = 10$, $f(0) = 3$, $f(2) = 3$, $f(4) = -1$.
