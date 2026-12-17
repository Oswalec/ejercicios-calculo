---
titulo: "Volumen de una esfera por el método de discos"
tema: "integrales"
seccion: "volumenes"
dificultad: "intermedio"
metodo: "Método de discos y simetría"
orden: 2
grafica:
  x: [-5, 5]
  y: [-3.1, 3.1]
  curvas:
    - expr: "sqrt(9 - x^2)"
      etiqueta: 'y = \sqrt{9 - x^2}'
      desde: -3
      hasta: 3
    - expr: "-sqrt(9 - x^2)"
      estilo: "referencia"
      desde: -3
      hasta: 3
  regiones:
    - arriba: "sqrt(9 - x^2)"
      desde: -3
      hasta: 3
  descripcion: "La semicircunferencia y = √(9 − x²) gira alrededor del eje x y genera una esfera de radio 3; cada corte vertical es un disco de radio √(9 − x²)."
---

## Enunciado

La región bajo la semicircunferencia $y = \sqrt{9 - x^2}$ y sobre el eje $x$ gira alrededor del eje $x$. Calcula el volumen del sólido.

## Solución

1. La semicircunferencia corta al eje $x$ en $x = \pm 3$. Cada corte es un disco de radio $R(x) = \sqrt{9 - x^2}$.
2. Método de discos:

   $$
   V = \pi\int_{-3}^{3} \left(\sqrt{9 - x^2}\right)^2 dx = \pi\int_{-3}^{3} \left(9 - x^2\right) dx
   $$

3. El integrando es par: $V = 2\pi\int_{0}^{3} \left(9 - x^2\right) dx = 2\pi\left[9x - \frac{x^3}{3}\right]_{0}^{3} = 2\pi(27 - 9) = 36\pi$.
4. Comprobación: es una esfera de radio $3$, con volumen $\frac{4}{3}\pi \cdot 3^3 = 36\pi$.

**Resultado final:** $V = 36\pi$ unidades cúbicas.
