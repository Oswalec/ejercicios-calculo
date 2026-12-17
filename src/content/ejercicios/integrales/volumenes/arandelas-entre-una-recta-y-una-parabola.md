---
titulo: "Arandelas entre una recta y una parábola"
tema: "integrales"
seccion: "volumenes"
dificultad: "intermedio"
metodo: "Método de arandelas alrededor del eje x"
orden: 4
grafica:
  x: [-0.5, 2.5]
  y: [-4.5, 4.5]
  curvas:
    - expr: "2x"
      etiqueta: 'y = 2x'
      desde: 0
      hasta: 2.2
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: 0
      hasta: 2.1
    - expr: "-2x"
      estilo: "referencia"
      desde: 0
      hasta: 2
    - expr: "-x^2"
      estilo: "referencia"
      desde: 0
      hasta: 2
  regiones:
    - arriba: "2x"
      abajo: "x^2"
      desde: 0
      hasta: 2
    - arriba: "-x^2"
      abajo: "-2x"
      desde: 0
      hasta: 2
      estilo: "secundaria"
  puntos:
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
  descripcion: "La región entre y = 2x (arriba) e y = x² (abajo), en [0, 2], gira alrededor del eje x; con su reflejo se ve el corte del sólido, cuyas secciones son arandelas."
---

## Enunciado

La región limitada por $y = 2x$ e $y = x^2$ gira alrededor del eje $x$. Calcula el volumen del sólido.

## Solución

1. Corte: $2x = x^2 \iff x(x - 2) = 0$, de donde $x = 0$ y $x = 2$. En $[0, 2]$, $2x \ge x^2$.
2. Cada corte vertical es una arandela con radio exterior $R(x) = 2x$ y radio interior $r(x) = x^2$.
3. Método de arandelas:

   $$
   V = \pi\int_{0}^{2} \left(R^2 - r^2\right) dx = \pi\int_{0}^{2} \left(4x^2 - x^4\right) dx
   $$

4. Calculamos: $V = \pi\left[\frac{4x^3}{3} - \frac{x^5}{5}\right]_{0}^{2} = \pi\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{64\pi}{15}$.

**Resultado final:** $V = \dfrac{64\pi}{15}$ unidades cúbicas.
