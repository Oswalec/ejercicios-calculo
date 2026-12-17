---
titulo: "Área barrida por una espiral de Arquímedes"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "basico"
metodo: "Fórmula del área en coordenadas polares"
orden: 2
grafica:
  x: [-4, 2]
  y: [-1, 2.74]
  curvas:
    - expr: "x"
      etiqueta: 'r = \theta'
      desde: 0
      hasta: 3.141593
      polar: true
  regiones:
    - arriba: "x"
      desde: 0
      hasta: 3.141593
      polar: true
  puntos:
    - x: -3.1416
      y: 0
      etiqueta: 'θ = π'
    - x: 0
      y: 1.5708
      etiqueta: 'θ = π/2'
  descripcion: "Espiral de Arquímedes r = θ para 0 ≤ θ ≤ π: el radio crece con el ángulo; la región sombreada es la barrida por el radio vector."
---

## Enunciado

Calcula el área de la región barrida por el radio vector de la espiral $r = \theta$ cuando $\theta$ va de $0$ a $\pi$.

## Solución

1. En $[0, \pi]$ se cumple $r = \theta \ge 0$, y cada ángulo da un único punto de la espiral.
2. Área en polares:

   $$
   A = \frac{1}{2}\int_{0}^{\pi} \theta^2\,d\theta
   $$

3. Calculamos: $A = \frac{1}{2}\left[\frac{\theta^3}{3}\right]_{0}^{\pi} = \frac{\pi^3}{6}$.

**Resultado final:** $A = \dfrac{\pi^3}{6} \approx 5.17$ unidades cuadradas.
