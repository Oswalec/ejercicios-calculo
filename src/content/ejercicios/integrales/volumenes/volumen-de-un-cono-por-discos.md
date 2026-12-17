---
titulo: "Volumen de un cono por el método de discos"
tema: "integrales"
seccion: "volumenes"
dificultad: "basico"
metodo: "Método de discos alrededor del eje x"
orden: 1
grafica:
  x: [-0.5, 4.5]
  y: [-2.5, 2.5]
  curvas:
    - expr: "x/2"
      etiqueta: 'y = \tfrac{x}{2}'
      desde: 0
      hasta: 4
    - expr: "-x/2"
      estilo: "referencia"
      desde: 0
      hasta: 4
  regiones:
    - arriba: "x/2"
      desde: 0
      hasta: 4
    - arriba: "-x/2"
      desde: 0
      hasta: 4
      estilo: "secundaria"
  segmentos:
    - de: [4, -2]
      a: [4, 2]
      estilo: "referencia"
  descripcion: "El triángulo bajo y = x/2, entre x = 0 y x = 4, gira alrededor del eje x; con su reflejo forma el perfil de un cono de radio 2 y altura 4."
---

## Enunciado

La región limitada por $y = \dfrac{x}{2}$, el eje $x$ y la recta $x = 4$ gira alrededor del eje $x$. Calcula el volumen del sólido y compruébalo con la fórmula del cono.

## Solución

1. Cada corte perpendicular al eje $x$ es un disco de radio $R(x) = \frac{x}{2}$, con $0 \le x \le 4$.
2. Método de discos:

   $$
   V = \pi\int_{0}^{4} \left[R(x)\right]^2 dx = \pi\int_{0}^{4} \frac{x^2}{4}\,dx
   $$

3. Calculamos: $V = \pi\left[\frac{x^3}{12}\right]_{0}^{4} = \pi \cdot \frac{64}{12} = \frac{16\pi}{3}$.
4. Comprobación: el sólido es un cono de radio $r = 2$ y altura $h = 4$; su volumen es $\frac{1}{3}\pi r^2 h = \frac{1}{3}\pi \cdot 4 \cdot 4 = \frac{16\pi}{3}$.

**Resultado final:** $V = \dfrac{16\pi}{3}$ unidades cúbicas.
