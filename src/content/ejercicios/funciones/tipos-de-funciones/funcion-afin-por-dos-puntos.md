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

1. La pendiente es el cociente de las diferencias: $m = \frac{9 - 3}{4 - 1} = \frac{6}{3} = 2$.
2. Usamos el punto $(1, 3)$: $3 = 2(1) + b$, de donde $b = 1$.
3. Comprobación con el otro punto: $f(4) = 2(4) + 1 = 9$.
4. Como $b \neq 0$, es una función afín y no lineal en sentido estricto (su gráfica no pasa por el origen).

**Resultado final:** $f(x) = 2x + 1$
