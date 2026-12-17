---
titulo: "Área común a una circunferencia y una cardioide"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "avanzado"
metodo: "Puntos de intersección, simetría y división del área polar"
orden: 8
grafica:
  x: [-1.5, 3.64]
  y: [-1.6, 1.6]
  curvas:
    - expr: "3cos(x)"
      etiqueta: 'r = 3\cos\theta'
      desde: -1.570796
      hasta: 1.570796
      polar: true
    - expr: "1 + cos(x)"
      etiqueta: 'r = 1 + \cos\theta'
      polar: true
  regiones:
    - arriba: "1 + cos(x)"
      desde: -1.047198
      hasta: 1.047198
      polar: true
    - arriba: "3cos(x)"
      desde: 1.047198
      hasta: 1.570796
      polar: true
    - arriba: "3cos(x)"
      desde: -1.570796
      hasta: -1.047198
      polar: true
  puntos:
    - x: 0.75
      y: 1.299
      etiqueta: 'θ = π/3'
    - x: 0.75
      y: -1.299
      etiqueta: 'θ = −π/3'
    - x: 0
      y: 0
      etiqueta: 'polo'
  descripcion: "Región común (sombreada) a la circunferencia r = 3 cos θ y la cardioide r = 1 + cos θ: el borde es la cardioide para |θ| ≤ π/3 y la circunferencia para π/3 ≤ |θ| ≤ π/2."
---

## Enunciado

Halla los puntos de intersección de la circunferencia $r = 3\cos\theta$ y la cardioide $r = 1 + \cos\theta$, y calcula el área de la región común a ambas.

## Solución

1. Intersección: $3\cos\theta = 1 + \cos\theta \iff \cos\theta = \frac{1}{2} \iff \theta = \pm\frac{\pi}{3}$, con $r = \frac{3}{2}$. Además, ambas pasan por el polo (la circunferencia en $\theta = \frac{\pi}{2}$ y la cardioide en $\theta = \pi$), aunque con ángulos distintos.
2. Para $0 \le \theta \le \frac{\pi}{3}$ la cardioide queda dentro ($1 + \cos\theta \le 3\cos\theta$); para $\frac{\pi}{3} \le \theta \le \frac{\pi}{2}$ queda dentro la circunferencia. Por simetría respecto del eje polar, duplicamos la mitad superior:

   $$
   A = 2\left[\frac{1}{2}\int_{0}^{\pi/3} \left(1 + \cos\theta\right)^2 d\theta + \frac{1}{2}\int_{\pi/3}^{\pi/2} 9\cos^2\theta\,d\theta\right]
   $$

3. Primera integral: $\int_{0}^{\pi/3} \left(1 + 2\cos\theta + \frac{1 + \cos 2\theta}{2}\right) d\theta = \left[\frac{3\theta}{2} + 2\operatorname{sen}\theta + \frac{\operatorname{sen} 2\theta}{4}\right]_{0}^{\pi/3} = \frac{\pi}{2} + \sqrt{3} + \frac{\sqrt{3}}{8} = \frac{\pi}{2} + \frac{9\sqrt{3}}{8}$.
4. Segunda integral: $\int_{\pi/3}^{\pi/2} 9\cos^2\theta\,d\theta = 9\left[\frac{\theta}{2} + \frac{\operatorname{sen} 2\theta}{4}\right]_{\pi/3}^{\pi/2} = 9\left(\frac{\pi}{12} - \frac{\sqrt{3}}{8}\right) = \frac{3\pi}{4} - \frac{9\sqrt{3}}{8}$.
5. Suma: $A = \frac{\pi}{2} + \frac{9\sqrt{3}}{8} + \frac{3\pi}{4} - \frac{9\sqrt{3}}{8} = \frac{5\pi}{4}$.

**Resultado final:** Se cortan en $\left(\dfrac{3}{2}, \pm\dfrac{\pi}{3}\right)$ y en el polo; el área común es $\dfrac{5\pi}{4}$ unidades cuadradas.
