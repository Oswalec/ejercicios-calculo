---
titulo: "Área de un cuarto de círculo con sustitución trigonométrica"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "basico"
metodo: "Sustitución x = sen θ con cambio de límites"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-0.4, 1.8]
  y: [-0.15, 1.22]
  curvas:
    - expr: "sqrt(1 - x^2)"
      etiqueta: 'y = \sqrt{1 - x^2}'
      desde: 0
      hasta: 1
  regiones:
    - arriba: "sqrt(1 - x^2)"
      desde: 0
      hasta: 1
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
  descripcion: "La curva y = √(1 − x²) es la mitad superior de la circunferencia de radio 1; entre x = 0 y x = 1 la región sombreada es un cuarto de círculo, de área π/4."
---

## Enunciado

Calcula $\displaystyle \int_{0}^{1} \sqrt{1 - x^2}\,dx$ e interpreta el resultado.

## Solución

1. El radical $\sqrt{1 - x^2}$ tiene la forma $\sqrt{a^2 - x^2}$ con $a = 1$. Sustitución:

   $$
   x = \operatorname{sen}\theta \qquad dx = \cos\theta\,d\theta \qquad \sqrt{1 - x^2} = \cos\theta
   $$

2. Cambiamos los límites con $\theta = \operatorname{arcsen} x$:

   $$
   x = 0 \implies \theta = 0, \qquad x = 1 \implies \theta = \frac{\pi}{2}
   $$

3. La integral queda en $\theta$; usamos $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$:

   $$
   \int_{0}^{\pi/2} \cos^2\theta\,d\theta = \frac{1}{2}\int_{0}^{\pi/2} \left(1 + \cos 2\theta\right) d\theta = \frac{1}{2}\left[\theta + \frac{\operatorname{sen} 2\theta}{2}\right]_{0}^{\pi/2}
   $$

4. Evaluamos ($\operatorname{sen}\pi = \operatorname{sen} 0 = 0$): $\frac{1}{2} \cdot \frac{\pi}{2} = \frac{\pi}{4}$.
5. Interpretación: $y = \sqrt{1 - x^2}$ es la semicircunferencia superior de radio $1$. En $[0, 1]$ encierra un cuarto del círculo, de área $\frac{\pi \cdot 1^2}{4} = \frac{\pi}{4}$: coincide.

**Resultado final:** $\displaystyle \int_{0}^{1} \sqrt{1 - x^2}\,dx = \frac{\pi}{4}$ (área de un cuarto de círculo de radio $1$).
