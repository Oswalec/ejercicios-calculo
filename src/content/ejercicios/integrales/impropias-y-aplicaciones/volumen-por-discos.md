---
titulo: "Volumen de revolución por discos"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Método de discos: V = π∫[f(x)]² dx"
orden: 6
grafica:
  x: [-0.5, 4.5]
  y: [-2.5, 2.5]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'y = \sqrt{x}'
      desde: 0
      hasta: 4
    - expr: "-sqrt(x)"
      estilo: "referencia"
      desde: 0
      hasta: 4
  regiones:
    - arriba: "sqrt(x)"
      desde: 0
      hasta: 4
    - arriba: "-sqrt(x)"
      desde: 0
      hasta: 4
      estilo: "secundaria"
  segmentos:
    - de: [4, -2]
      a: [4, 2]
      estilo: "referencia"
  descripcion: "La región bajo y = √x en [0, 4] gira alrededor del eje x; con su reflejo forma el perfil del sólido. Cada corte vertical es un disco de radio √x."
---

## Enunciado

La región bajo $y = \sqrt{x}$, entre $x = 0$ y $x = 4$, gira alrededor del eje $x$. Calcula el volumen del sólido.

## Solución

1. Cada sección perpendicular al eje $x$ es un disco de radio $R(x) = \sqrt{x}$ y área $\pi R^2 = \pi x$.
2. Método de discos:

   $$
   V = \pi\int_{a}^{b} \left[R(x)\right]^2 dx = \pi\int_{0}^{4} \left(\sqrt{x}\right)^2 dx = \pi\int_{0}^{4} x\,dx
   $$

3. Calculamos:

   $$
   V = \pi\left[\frac{x^2}{2}\right]_{0}^{4} = \pi \cdot \frac{16}{2} = 8\pi
   $$

**Resultado final:** $V = 8\pi \approx 25.13$ unidades cúbicas.
