---
titulo: "Función cuadrática a partir de sus raíces"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "intermedio"
metodo: "Forma factorizada de la cuadrática"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1, 7]
  y: [-10, 12]
  curvas:
    - expr: "2x^2 - 12x + 10"
      etiqueta: 'f(x) = 2x^2 - 12x + 10'
  puntos:
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
    - x: 5
      y: 0
      etiqueta: '(5, 0)'
    - x: 0
      y: 10
      etiqueta: '(0, 10)'
    - x: 3
      y: -8
      etiqueta: '(3, −8)'
  descripcion: "f(x) = 2x² − 12x + 10 corta al eje x en 1 y 5, pasa por (0, 10) y tiene su vértice en (3, −8)."
---

## Enunciado

Halla la función cuadrática cuyos ceros son $x = 1$ y $x = 5$ y cuya gráfica pasa por $(0, 10)$. Indica su vértice.

## Solución

1. Una cuadrática con ceros $r_1$ y $r_2$ se escribe $f(x) = a(x - r_1)(x - r_2)$ con $a \neq 0$: $f(x) = a(x - 1)(x - 5)$.
2. Usamos el punto $(0, 10)$: $a(-1)(-5) = 5a = 10$, de donde $a = 2$.
3. Desarrollamos: $f(x) = 2(x^2 - 6x + 5) = 2x^2 - 12x + 10$.
4. El vértice está en el punto medio de las raíces, $x = 3$, y $f(3) = 2(2)(-2) = -8$. Como $a > 0$, abre hacia arriba.

**Resultado final:** $f(x) = 2x^2 - 12x + 10$, con vértice en $(3, -8)$.
