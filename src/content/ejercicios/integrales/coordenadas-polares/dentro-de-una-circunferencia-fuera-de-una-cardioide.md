---
titulo: "Región dentro de una circunferencia y fuera de una cardioide"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "intermedio"
metodo: "Área entre dos curvas polares"
orden: 7
grafica:
  x: [-3, 3]
  y: [-0.5, 3.2]
  curvas:
    - expr: "3sen(x)"
      etiqueta: 'r = 3\operatorname{sen}\theta'
      desde: 0
      hasta: 3.141593
      polar: true
    - expr: "1 + sen(x)"
      etiqueta: 'r = 1 + \operatorname{sen}\theta'
      polar: true
  regiones:
    - arriba: "3sen(x)"
      abajo: "1 + sen(x)"
      desde: 0.523599
      hasta: 2.617994
      polar: true
  puntos:
    - x: 1.299
      y: 0.75
      etiqueta: 'θ = π/6'
    - x: -1.299
      y: 0.75
      etiqueta: 'θ = 5π/6'
  descripcion: "Región sombreada dentro de la circunferencia r = 3 sen θ y fuera de la cardioide r = 1 + sen θ; las curvas se cortan en θ = π/6 y θ = 5π/6."
---

## Enunciado

Calcula el área de la región que está dentro de la circunferencia $r = 3\operatorname{sen}\theta$ y fuera de la cardioide $r = 1 + \operatorname{sen}\theta$.

## Solución

1. Intersección: $3\operatorname{sen}\theta = 1 + \operatorname{sen}\theta \iff \operatorname{sen}\theta = \frac{1}{2}$, de donde $\theta = \frac{\pi}{6}$ y $\theta = \frac{5\pi}{6}$.
2. Entre esos ángulos, $3\operatorname{sen}\theta \ge 1 + \operatorname{sen}\theta$: la circunferencia es el borde exterior.
3. Área entre curvas polares, $A = \frac{1}{2}\int \left(r_{\text{ext}}^2 - r_{\text{int}}^2\right) d\theta$:

   $$
   A = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left[9\operatorname{sen}^2\theta - \left(1 + \operatorname{sen}\theta\right)^2\right] d\theta = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left(8\operatorname{sen}^2\theta - 2\operatorname{sen}\theta - 1\right) d\theta
   $$

4. Término a término en $\left[\frac{\pi}{6}, \frac{5\pi}{6}\right]$:
   - $\int 8\operatorname{sen}^2\theta\,d\theta = \left[4\theta - 2\operatorname{sen} 2\theta\right] = \frac{8\pi}{3} - 2\left(-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2}\right) = \frac{8\pi}{3} + 2\sqrt{3}$.
   - $\int 2\operatorname{sen}\theta\,d\theta = \left[-2\cos\theta\right] = 2\left(\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2}\right) = 2\sqrt{3}$.
   - $\int 1\,d\theta = \frac{2\pi}{3}$.
5. Entonces $A = \frac{1}{2}\left(\frac{8\pi}{3} + 2\sqrt{3} - 2\sqrt{3} - \frac{2\pi}{3}\right) = \frac{1}{2} \cdot 2\pi = \pi$.

**Resultado final:** $A = \pi$ unidades cuadradas.
