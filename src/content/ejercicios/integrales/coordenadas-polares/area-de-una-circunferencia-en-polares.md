---
titulo: "Área de una circunferencia dada en polares"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "basico"
metodo: "Fórmula del área en coordenadas polares"
orden: 1
grafica:
  x: [-1, 6]
  y: [-2.2, 2.2]
  curvas:
    - expr: "4cos(x)"
      etiqueta: 'r = 4\cos\theta'
      desde: -1.570796
      hasta: 1.570796
      polar: true
  regiones:
    - arriba: "4cos(x)"
      desde: -1.570796
      hasta: 1.570796
      polar: true
  puntos:
    - x: 0
      y: 0
      etiqueta: 'polo'
  descripcion: "La curva r = 4 cos θ es una circunferencia de centro (2, 0) y radio 2; se recorre una vez cuando θ va de −π/2 a π/2."
---

## Enunciado

Calcula el área de la región encerrada por la curva polar $r = 4\cos\theta$ y comprueba el resultado con la fórmula del círculo.

## Solución

1. Identificamos la curva: multiplicando por $r$, $r^2 = 4r\cos\theta$, es decir, $x^2 + y^2 = 4x$, o $(x - 2)^2 + y^2 = 4$: circunferencia de centro $(2, 0)$ y radio $2$.
2. Se recorre una sola vez con $r \ge 0$ cuando $\cos\theta \ge 0$, es decir, para $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.
3. Área en polares, $A = \frac{1}{2}\int_{\alpha}^{\beta} r^2\,d\theta$:

   $$
   A = \frac{1}{2}\int_{-\pi/2}^{\pi/2} 16\cos^2\theta\,d\theta = 8\int_{-\pi/2}^{\pi/2} \frac{1 + \cos 2\theta}{2}\,d\theta
   $$

4. Calculamos: $A = 4\left[\theta + \frac{\operatorname{sen} 2\theta}{2}\right]_{-\pi/2}^{\pi/2} = 4\left(\frac{\pi}{2} + \frac{\pi}{2}\right) = 4\pi$.
5. Comprobación: un círculo de radio $2$ tiene área $\pi \cdot 2^2 = 4\pi$.

**Resultado final:** $A = 4\pi$ unidades cuadradas.
