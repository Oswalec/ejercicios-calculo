---
titulo: "Criterio de la recta vertical con una circunferencia"
tema: "funciones"
seccion: "conceptos-fundamentales"
dificultad: "intermedio"
metodo: "Criterio de la recta vertical"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-8.5, 8.5]
  y: [-5.3, 5.3]
  curvas:
    - expr: "sqrt(25 - x^2)"
      etiqueta: 'y = \sqrt{25 - x^2}'
      desde: -5
      hasta: 5
    - expr: "-sqrt(25 - x^2)"
      etiqueta: 'y = -\sqrt{25 - x^2}'
      estilo: "secundaria"
      desde: -5
      hasta: 5
  segmentos:
    - de: [3, -5.3]
      a: [3, 5.3]
      estilo: "referencia"
  puntos:
    - x: 3
      y: 4
      etiqueta: '(3, 4)'
    - x: 3
      y: -4
      etiqueta: '(3, −4)'
  descripcion: "La recta vertical x = 3 corta a la circunferencia x² + y² = 25 en dos puntos, (3, 4) y (3, −4): no es función de x. La semicircunferencia superior (verde) sí lo es."
---

## Enunciado

¿La ecuación $x^2 + y^2 = 25$ define a $y$ como función de $x$? ¿Y la ecuación $y = \sqrt{25 - x^2}$?

## Solución

1. **Criterio de la recta vertical**: una curva es gráfica de una función de $x$ si toda recta vertical la corta **a lo sumo en un punto**.
2. **Circunferencia** $x^2 + y^2 = 25$: probamos con la recta $x = 3$:

   $$
   9 + y^2 = 25 \implies y^2 = 16 \implies y = 4 \ \text{o} \ y = -4
   $$

   La recta $x = 3$ corta en dos puntos, $(3, 4)$ y $(3, -4)$: **no** es función de $x$.
3. **Semicircunferencia** $y = \sqrt{25 - x^2}$: la raíz cuadrada principal da un **único** valor $y \ge 0$ para cada $x$ con $25 - x^2 \ge 0$.
4. Dominio: $25 - x^2 \ge 0 \iff -5 \le x \le 5$. Su gráfica es la mitad superior de la circunferencia, y cada recta vertical la corta en un solo punto: **sí** es función.

**Resultado final:** $x^2 + y^2 = 25$ no define una función de $x$; $y = \sqrt{25 - x^2}$ sí, con dominio $[-5, 5]$.
