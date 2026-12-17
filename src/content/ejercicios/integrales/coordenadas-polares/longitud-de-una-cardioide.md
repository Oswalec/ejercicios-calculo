---
titulo: "Longitud de una cardioide"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "intermedio"
metodo: "Longitud de arco en polares e identidad del ángulo mitad"
orden: 9
grafica:
  x: [-1.2, 3]
  y: [-1.3, 1.3]
  curvas:
    - expr: "1 + cos(x)"
      etiqueta: 'r = 1 + \cos\theta'
      polar: true
  puntos:
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
    - x: 0
      y: 0
      etiqueta: 'polo'
  descripcion: "Cardioide r = 1 + cos θ, recorrida una vez con θ de 0 a 2π; se pide la longitud de todo su contorno."
---

## Enunciado

Calcula la longitud total de la cardioide $r = 1 + \cos\theta$.

## Solución

1. Longitud de arco en polares: $L = \int_{\alpha}^{\beta} \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$. Aquí $\frac{dr}{d\theta} = -\operatorname{sen}\theta$.
2. Radicando: $(1 + \cos\theta)^2 + \operatorname{sen}^2\theta = 1 + 2\cos\theta + \cos^2\theta + \operatorname{sen}^2\theta = 2 + 2\cos\theta$.
3. Ángulo mitad: $1 + \cos\theta = 2\cos^2\frac{\theta}{2}$, así que $\sqrt{2 + 2\cos\theta} = \sqrt{4\cos^2\frac{\theta}{2}} = 2\left|\cos\frac{\theta}{2}\right|$.
4. En $[0, \pi]$, $\cos\frac{\theta}{2} \ge 0$, y la curva es simétrica respecto del eje polar. Entonces:

   $$
   L = 2\int_{0}^{\pi} 2\cos\frac{\theta}{2}\,d\theta = 4\left[2\operatorname{sen}\frac{\theta}{2}\right]_{0}^{\pi} = 8
   $$

**Resultado final:** $L = 8$ unidades.
