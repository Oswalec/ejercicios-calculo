---
titulo: "Representación gráfica de |x − 1| con una tabla"
tema: "funciones"
seccion: "conceptos-fundamentales"
dificultad: "basico"
metodo: "Definición por partes del valor absoluto y tabla de valores"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-2, 4]
  y: [-0.5, 3.5]
  curvas:
    - expr: "abs(x - 1)"
      etiqueta: 'f(x) = |x - 1|'
  puntos:
    - x: -1
      y: 2
      etiqueta: '(−1, 2)'
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
    - x: 2
      y: 1
      etiqueta: '(2, 1)'
    - x: 3
      y: 2
      etiqueta: '(3, 2)'
  descripcion: "Gráfica en «V» de f(x) = |x − 1| con vértice en (1, 0), junto con los puntos de la tabla de valores."
---

## Enunciado

Describe la gráfica de

$$
f(x) = |x - 1|
$$

escribiéndola por partes y con una tabla de valores.

## Solución

1. **Definición del valor absoluto**: $|u| = u$ si $u \ge 0$ y $|u| = -u$ si $u < 0$. Con $u = x - 1$:

   $$
   f(x) = \begin{cases} 1 - x, & x < 1 \\ x - 1, & x \ge 1 \end{cases}
   $$

2. **Tabla de valores**:

   | $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
   | --- | --- | --- | --- | --- | --- |
   | $f(x)$ | $2$ | $1$ | $0$ | $1$ | $2$ |

3. **Cada tramo es una recta**: para $x < 1$, $y = 1 - x$ (pendiente $-1$); para $x \ge 1$, $y = x - 1$ (pendiente $1$).
4. **Vértice**: las dos semirrectas se unen en $(1, 0)$. La gráfica tiene forma de «V», es simétrica respecto de la recta $x = 1$, con dominio $\mathbb{R}$ y rango $[0, \infty)$.

**Resultado final:** Gráfica en forma de «V» con vértice en $(1, 0)$; $f(x) = 1 - x$ para $x < 1$ y $f(x) = x - 1$ para $x \ge 1$.
