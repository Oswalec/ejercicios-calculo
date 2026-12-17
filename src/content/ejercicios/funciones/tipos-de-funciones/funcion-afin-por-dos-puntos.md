---
titulo: "Función afín que pasa por dos puntos"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "basico"
metodo: "Pendiente y ecuación punto-pendiente"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-1, 6]
  y: [-2, 12]
  curvas:
    - expr: "2x + 1"
      etiqueta: 'f(x) = 2x + 1'
  puntos:
    - x: 1
      y: 3
      etiqueta: '(1, 3)'
    - x: 4
      y: 9
      etiqueta: '(4, 9)'
  descripcion: "La recta f(x) = 2x + 1 pasa por (1, 3) y (4, 9)."
---

## Enunciado

Halla la función afín $f(x) = mx + b$ cuya gráfica pasa por $(1, 3)$ y $(4, 9)$.

## Solución

1. **Pendiente**: cociente de la diferencia de $y$ entre la diferencia de $x$:

   $$
   m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{9 - 3}{4 - 1} = \frac{6}{3} = 2
   $$

2. **Ordenada en el origen**: usamos el punto $(1, 3)$ en $y = mx + b$:

   $$
   3 = 2(1) + b \implies b = 1
   $$

3. **Comprobación** con el otro punto: $f(4) = 2(4) + 1 = 9$.
4. Como $b \neq 0$, la gráfica no pasa por el origen: es afín y no lineal en sentido estricto.

**Resultado final:** $f(x) = 2x + 1$
