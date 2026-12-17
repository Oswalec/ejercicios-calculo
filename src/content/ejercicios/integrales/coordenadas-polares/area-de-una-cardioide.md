---
titulo: "Área encerrada por una cardioide"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "intermedio"
metodo: "Área polar e identidad del ángulo doble"
orden: 3
grafica:
  x: [-1.2, 3]
  y: [-1.3, 1.3]
  curvas:
    - expr: "1 + cos(x)"
      etiqueta: 'r = 1 + \cos\theta'
      polar: true
  regiones:
    - arriba: "1 + cos(x)"
      desde: 0
      hasta: 6.283185
      polar: true
  puntos:
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
    - x: 0
      y: 0
      etiqueta: 'polo'
  descripcion: "Cardioide r = 1 + cos θ: pasa por el polo en θ = π y llega a r = 2 en θ = 0. Se recorre una vez con θ de 0 a 2π."
---

## Enunciado

Calcula el área de la región encerrada por la cardioide $r = 1 + \cos\theta$.

## Solución

1. La curva se recorre una vez para $0 \le \theta \le 2\pi$, con $r \ge 0$.
2. Área en polares:

   $$
   A = \frac{1}{2}\int_{0}^{2\pi} \left(1 + \cos\theta\right)^2 d\theta = \frac{1}{2}\int_{0}^{2\pi} \left(1 + 2\cos\theta + \cos^2\theta\right) d\theta
   $$

3. Integramos término a término en $[0, 2\pi]$: $\int 1\,d\theta = 2\pi$; $\int 2\cos\theta\,d\theta = 2\left[\operatorname{sen}\theta\right]_{0}^{2\pi} = 0$; $\int \cos^2\theta\,d\theta = \int \frac{1 + \cos 2\theta}{2}\,d\theta = \pi$.
4. Entonces $A = \frac{1}{2}(2\pi + 0 + \pi) = \frac{3\pi}{2}$.

**Resultado final:** $A = \dfrac{3\pi}{2}$ unidades cuadradas.
