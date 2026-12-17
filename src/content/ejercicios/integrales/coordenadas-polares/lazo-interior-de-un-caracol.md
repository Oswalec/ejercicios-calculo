---
titulo: "Área del lazo interior de un caracol"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "avanzado"
metodo: "Intervalo donde r es negativo y área polar"
orden: 6
grafica:
  x: [-1.5, 5.5]
  y: [-2.2, 2.2]
  curvas:
    - expr: "1 + 2cos(x)"
      etiqueta: 'r = 1 + 2\cos\theta'
      polar: true
  regiones:
    - arriba: "1 + 2cos(x)"
      desde: 2.094395
      hasta: 4.18879
      polar: true
  puntos:
    - x: 0
      y: 0
      etiqueta: 'polo'
  descripcion: "Caracol r = 1 + 2 cos θ: el lazo interior (sombreado) se forma cuando r < 0, para 2π/3 < θ < 4π/3."
---

## Enunciado

Calcula el área del lazo interior del caracol $r = 1 + 2\cos\theta$.

## Solución

1. El lazo interior se recorre cuando $r \le 0$: $1 + 2\cos\theta \le 0 \iff \cos\theta \le -\frac{1}{2} \iff \frac{2\pi}{3} \le \theta \le \frac{4\pi}{3}$.
2. La fórmula usa $r^2$, así que el signo de $r$ no afecta:

   $$
   A = \frac{1}{2}\int_{2\pi/3}^{4\pi/3} \left(1 + 4\cos\theta + 4\cos^2\theta\right) d\theta
   $$

3. Término a término en $\left[\frac{2\pi}{3}, \frac{4\pi}{3}\right]$:
   - $\int 1\,d\theta = \frac{2\pi}{3}$.
   - $\int 4\cos\theta\,d\theta = 4\left(\operatorname{sen}\frac{4\pi}{3} - \operatorname{sen}\frac{2\pi}{3}\right) = 4\left(-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2}\right) = -4\sqrt{3}$.
   - $\int 4\cos^2\theta\,d\theta = \left[2\theta + \operatorname{sen} 2\theta\right]_{2\pi/3}^{4\pi/3} = \frac{4\pi}{3} + \left(\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2}\right) = \frac{4\pi}{3} + \sqrt{3}$.
4. Suma: $\frac{2\pi}{3} - 4\sqrt{3} + \frac{4\pi}{3} + \sqrt{3} = 2\pi - 3\sqrt{3}$.
5. Entonces $A = \frac{1}{2}\left(2\pi - 3\sqrt{3}\right) = \pi - \frac{3\sqrt{3}}{2}$.

**Resultado final:** $A = \pi - \dfrac{3\sqrt{3}}{2} \approx 0.544$ unidades cuadradas.
