---
titulo: "Área bajo una parábola desplazada hacia arriba"
tema: "integrales"
seccion: "areas"
dificultad: "basico"
metodo: "Integral definida de una función no negativa"
orden: 1
grafica:
  x: [-0.5, 3.5]
  y: [-1, 12]
  curvas:
    - expr: "x^2 + 2"
      etiqueta: 'y = x^2 + 2'
  regiones:
    - arriba: "x^2 + 2"
      desde: 0
      hasta: 3
  segmentos:
    - de: [3, 0]
      a: [3, 11]
      estilo: "referencia"
  descripcion: "Región sombreada bajo la parábola y = x² + 2, sobre el eje x, entre las rectas x = 0 y x = 3."
---

## Enunciado

Calcula el área de la región limitada por la curva $y = x^2 + 2$, el eje $x$ y las rectas $x = 0$ y $x = 3$.

## Solución

1. En $[0, 3]$ se cumple $x^2 + 2 \ge 2 > 0$: la curva está por encima del eje $x$, así que el área es directamente la integral.
2. Planteamos:

   $$
   A = \int_{0}^{3} \left(x^2 + 2\right) dx
   $$

3. Primitiva: $\displaystyle \int \left(x^2 + 2\right) dx = \frac{x^3}{3} + 2x$.
4. Regla de Barrow: $A = \left[\frac{x^3}{3} + 2x\right]_{0}^{3} = (9 + 6) - 0 = 15$.

**Resultado final:** $A = 15$ unidades cuadradas.
