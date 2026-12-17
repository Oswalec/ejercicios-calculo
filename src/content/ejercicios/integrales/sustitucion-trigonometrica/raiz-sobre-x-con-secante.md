---
titulo: "Integral de √(x² − 1)/x con secante"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "avanzado"
metodo: "Sustitución x = sec θ e identidad tan² θ = sec² θ − 1"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-1, 7]
  y: [-0.8, 4.18]
  ejes: false
  segmentos:
    - de: [0, 0]
      a: [5, 0]
    - de: [5, 0]
      a: [5, 3.5]
    - de: [0, 0]
      a: [5, 3.5]
    - de: [4.6, 0]
      a: [4.6, 0.4]
      estilo: "referencia"
    - de: [4.6, 0.4]
      a: [5, 0.4]
      estilo: "referencia"
  textos:
    - x: 2.5
      y: -0.45
      texto: "1"
    - x: 5.6
      y: 1.75
      texto: "√(x² − 1)"
    - x: 1.9
      y: 2.3
      texto: "x"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = sec θ: cateto opuesto √(x² − 1), cateto adyacente 1 e hipotenusa x."
---

## Enunciado

Calcula $\displaystyle \int \frac{\sqrt{x^2 - 1}}{x}\,dx$, para $x > 1$.

## Solución

1. El radical $\sqrt{x^2 - 1}$ tiene la forma $\sqrt{x^2 - a^2}$ con $a = 1$. Sustitución, con $\theta \in \left(0, \frac{\pi}{2}\right)$ porque $x > 1$:

   $$
   x = \sec\theta \qquad dx = \sec\theta\tan\theta\,d\theta \qquad \sqrt{x^2 - 1} = \tan\theta
   $$

2. La integral queda en $\theta$ (se cancela $\sec\theta$):

   $$
   \int \frac{\tan\theta}{\sec\theta} \cdot \sec\theta\tan\theta\,d\theta = \int \tan^2\theta\,d\theta
   $$

3. Identidad $\tan^2\theta = \sec^2\theta - 1$:

   $$
   \int \left(\sec^2\theta - 1\right) d\theta = \tan\theta - \theta
   $$

4. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\tan\theta = \sqrt{x^2 - 1}$ y $\theta = \operatorname{arcsec} x$.
5. Resultado: $\sqrt{x^2 - 1} - \operatorname{arcsec} x + C$.
6. Comprobación: la derivada es $\frac{x}{\sqrt{x^2 - 1}} - \frac{1}{x\sqrt{x^2 - 1}} = \frac{x^2 - 1}{x\sqrt{x^2 - 1}} = \frac{\sqrt{x^2 - 1}}{x}$.

**Resultado final:** $\displaystyle \int \frac{\sqrt{x^2 - 1}}{x}\,dx = \sqrt{x^2 - 1} - \operatorname{arcsec} x + C$
