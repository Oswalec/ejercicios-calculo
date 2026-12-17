---
titulo: "Longitud de arco de la curva polar r = θ²"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "avanzado"
metodo: "Longitud de arco en polares y sustitución"
orden: 10
grafica:
  x: [-4.5, 3.2]
  y: [-0.5, 4.3]
  curvas:
    - expr: "x^2"
      etiqueta: 'r = \theta^{2}'
      desde: 0
      hasta: 2.236068
      polar: true
  puntos:
    - x: 0
      y: 0
      etiqueta: 'θ = 0'
    - x: -3.0864
      y: 3.9337
      etiqueta: 'θ = √5'
  descripcion: "Arco de la curva r = θ² desde el polo (θ = 0) hasta θ = √5, donde r = 5."
---

## Enunciado

Calcula la longitud del arco de la curva polar $r = \theta^2$ para $0 \le \theta \le \sqrt{5}$.

## Solución

1. Con $r = \theta^2$: $\frac{dr}{d\theta} = 2\theta$.
2. Radicando: $r^2 + \left(\frac{dr}{d\theta}\right)^2 = \theta^4 + 4\theta^2 = \theta^2\left(\theta^2 + 4\right)$. Como $\theta \ge 0$: $\sqrt{\theta^2\left(\theta^2 + 4\right)} = \theta\sqrt{\theta^2 + 4}$.
3. Longitud:

   $$
   L = \int_{0}^{\sqrt{5}} \theta\sqrt{\theta^2 + 4}\,d\theta
   $$

4. Sustitución $u = \theta^2 + 4$, $du = 2\theta\,d\theta$; límites $u = 4$ y $u = 9$:

   $$
   L = \frac{1}{2}\int_{4}^{9} u^{1/2}\,du = \frac{1}{2} \cdot \frac{2}{3}\left[u^{3/2}\right]_{4}^{9} = \frac{1}{3}(27 - 8) = \frac{19}{3}
   $$

**Resultado final:** $L = \dfrac{19}{3}$ unidades.
