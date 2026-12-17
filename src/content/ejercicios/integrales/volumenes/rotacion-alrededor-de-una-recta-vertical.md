---
titulo: "Rotación alrededor de la recta x = 3"
tema: "integrales"
seccion: "volumenes"
dificultad: "avanzado"
metodo: "Método de capas con eje desplazado"
orden: 9
grafica:
  x: [-0.5, 4]
  y: [-0.5, 5]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: 0
      hasta: 2.2
  regiones:
    - arriba: "x^2"
      desde: 0
      hasta: 2
  segmentos:
    - de: [3, -0.5]
      a: [3, 5]
      estilo: "secundaria"
    - de: [2, 0]
      a: [2, 4]
      estilo: "referencia"
  textos:
    - x: 3.45
      y: 4.5
      texto: "x = 3"
  descripcion: "La región bajo y = x² en [0, 2] gira alrededor de la recta vertical x = 3 (ámbar); una franja a la abscisa x está a distancia 3 − x del eje."
---

## Enunciado

La región limitada por $y = x^2$, el eje $x$ y la recta $x = 2$ gira alrededor de la recta $x = 3$. Calcula el volumen del sólido.

## Solución

1. El eje de giro es vertical, así que usamos capas con franjas verticales, con $0 \le x \le 2$.
2. Radio de la capa: la distancia de la franja al eje, $3 - x$ (positiva, porque $x \le 2 < 3$). Altura: $x^2$.
3. Método de capas:

   $$
   V = 2\pi\int_{0}^{2} (3 - x)\,x^2\,dx = 2\pi\int_{0}^{2} \left(3x^2 - x^3\right) dx
   $$

4. Calculamos: $V = 2\pi\left[x^3 - \frac{x^4}{4}\right]_{0}^{2} = 2\pi(8 - 4) = 8\pi$.

**Resultado final:** $V = 8\pi$ unidades cúbicas.
