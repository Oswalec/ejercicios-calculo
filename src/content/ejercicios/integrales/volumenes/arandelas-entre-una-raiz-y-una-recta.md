---
titulo: "Arandelas entre una raíz y una recta"
tema: "integrales"
seccion: "volumenes"
dificultad: "intermedio"
metodo: "Método de arandelas alrededor del eje x"
orden: 5
grafica:
  x: [-0.5, 4.5]
  y: [-2.5, 2.5]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'y = \sqrt{x}'
      desde: 0
    - expr: "x/2"
      etiqueta: 'y = \tfrac{x}{2}'
      desde: 0
    - expr: "-sqrt(x)"
      estilo: "referencia"
      desde: 0
      hasta: 4
    - expr: "-x/2"
      estilo: "referencia"
      desde: 0
      hasta: 4
  regiones:
    - arriba: "sqrt(x)"
      abajo: "x/2"
      desde: 0
      hasta: 4
    - arriba: "-x/2"
      abajo: "-sqrt(x)"
      desde: 0
      hasta: 4
      estilo: "secundaria"
  puntos:
    - x: 4
      y: 2
      etiqueta: '(4, 2)'
  descripcion: "La región entre y = √x (arriba) e y = x/2 (abajo), en [0, 4], gira alrededor del eje x; las líneas punteadas muestran el reflejo del perfil."
---

## Enunciado

La región limitada por $y = \sqrt{x}$ e $y = \dfrac{x}{2}$ gira alrededor del eje $x$. Calcula el volumen del sólido.

## Solución

1. Corte: $\sqrt{x} = \frac{x}{2}$. Elevando al cuadrado ($x \ge 0$): $x = \frac{x^2}{4} \iff x(x - 4) = 0$, de donde $x = 0$ y $x = 4$; ambos cumplen la ecuación original.
2. En $x = 1$: $\sqrt{1} = 1 > \frac{1}{2}$. Entonces el radio exterior es $R(x) = \sqrt{x}$ y el interior $r(x) = \frac{x}{2}$.
3. Método de arandelas:

   $$
   V = \pi\int_{0}^{4} \left(x - \frac{x^2}{4}\right) dx = \pi\left[\frac{x^2}{2} - \frac{x^3}{12}\right]_{0}^{4} = \pi\left(8 - \frac{16}{3}\right) = \frac{8\pi}{3}
   $$

**Resultado final:** $V = \dfrac{8\pi}{3}$ unidades cúbicas.
