---
titulo: "Discos alrededor del eje y"
tema: "integrales"
seccion: "volumenes"
dificultad: "intermedio"
metodo: "Método de discos integrando respecto de y"
orden: 3
grafica:
  x: [-3, 3]
  y: [-0.5, 5]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: 0
      hasta: 2.1
    - expr: "x^2"
      estilo: "referencia"
      desde: -2.1
      hasta: 0
    - expr: "4"
      etiqueta: 'y = 4'
      estilo: "referencia"
  regiones:
    - arriba: "4"
      abajo: "x^2"
      desde: 0
      hasta: 2
    - arriba: "4"
      abajo: "x^2"
      desde: -2
      hasta: 0
      estilo: "secundaria"
  descripcion: "La región del primer cuadrante entre la parábola y = x², el eje y y la recta y = 4 gira alrededor del eje y; cada corte horizontal es un disco de radio x = √y."
---

## Enunciado

La región del primer cuadrante limitada por $y = x^2$, el eje $y$ y la recta $y = 4$ gira alrededor del eje $y$. Calcula el volumen del sólido.

## Solución

1. Como el eje de giro es el eje $y$, cortamos perpendicularmente a él: discos horizontales a la altura $y$, con $0 \le y \le 4$.
2. Radio de cada disco: la distancia horizontal del eje $y$ a la curva. De $y = x^2$ con $x \ge 0$: $R(y) = \sqrt{y}$.
3. Método de discos:

   $$
   V = \pi\int_{0}^{4} \left(\sqrt{y}\right)^2 dy = \pi\int_{0}^{4} y\,dy = \pi\left[\frac{y^2}{2}\right]_{0}^{4} = 8\pi
   $$

**Resultado final:** $V = 8\pi$ unidades cúbicas.
