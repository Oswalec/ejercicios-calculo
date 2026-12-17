---
titulo: "Rotación alrededor de la recta y = 1"
tema: "integrales"
seccion: "volumenes"
dificultad: "avanzado"
metodo: "Método de discos con eje desplazado"
orden: 8
grafica:
  x: [-1.5, 1.5]
  y: [-0.5, 1.5]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
    - expr: "1"
      etiqueta: 'y = 1\ \text{(eje de giro)}'
      estilo: "referencia"
  regiones:
    - arriba: "1"
      abajo: "x^2"
      desde: -1
      hasta: 1
  puntos:
    - x: -1
      y: 1
      etiqueta: '(−1, 1)'
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "La región entre la parábola y = x² y la recta y = 1 gira alrededor de esa misma recta (punteada); cada corte vertical es un disco de radio 1 − x²."
---

## Enunciado

La región limitada por $y = x^2$ e $y = 1$ gira alrededor de la recta $y = 1$. Calcula el volumen del sólido.

## Solución

1. Corte: $x^2 = 1$, de donde $x = \pm 1$.
2. El eje de giro es el borde superior de la región. Cada corte vertical es un disco cuyo radio es la distancia de la curva al eje: $R(x) = 1 - x^2$.
3. Método de discos:

   $$
   V = \pi\int_{-1}^{1} \left(1 - x^2\right)^2 dx = 2\pi\int_{0}^{1} \left(1 - 2x^2 + x^4\right) dx
   $$

   (el integrando es par).
4. Calculamos: $V = 2\pi\left[x - \frac{2x^3}{3} + \frac{x^5}{5}\right]_{0}^{1} = 2\pi\left(1 - \frac{2}{3} + \frac{1}{5}\right) = 2\pi \cdot \frac{8}{15} = \frac{16\pi}{15}$.

**Resultado final:** $V = \dfrac{16\pi}{15}$ unidades cúbicas.
