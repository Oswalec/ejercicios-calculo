---
titulo: "Integral de √(4 − x²) con x = 2 sen θ"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = a sen θ"
orden: 1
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
      texto: "√(4 − x²)"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "2"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = 2 sen θ: cateto opuesto x, cateto adyacente √(4 − x²) e hipotenusa 2."
---

## Enunciado

Calcula $\displaystyle \int \sqrt{4 - x^2}\,dx$, para $|x| \le 2$.

## Solución

1. Elección de la sustitución según la forma del radical:

   | Radical | Sustitución | Identidad |
   | --- | --- | --- |
   | $\sqrt{a^2 - x^2}$ | $x = a\operatorname{sen}\theta$ | $1 - \operatorname{sen}^2\theta = \cos^2\theta$ |
   | $\sqrt{a^2 + x^2}$ | $x = a\tan\theta$ | $1 + \tan^2\theta = \sec^2\theta$ |
   | $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ |

   Aquí aparece $\sqrt{a^2 - x^2}$ con $a = 2$.
2. Sustitución, con $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (así $\cos\theta \ge 0$):

   $$
   x = 2\operatorname{sen}\theta \qquad dx = 2\cos\theta\,d\theta \qquad \sqrt{4 - x^2} = \sqrt{4\cos^2\theta} = 2\cos\theta
   $$

3. La integral queda en $\theta$; usamos la reducción de potencia $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$:

   $$
   \int 2\cos\theta \cdot 2\cos\theta\,d\theta = 4\int \cos^2\theta\,d\theta = 2\int \left(1 + \cos 2\theta\right) d\theta = 2\theta + \operatorname{sen} 2\theta
   $$

4. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\operatorname{sen}\theta = \frac{x}{2}$, $\cos\theta = \frac{\sqrt{4 - x^2}}{2}$ y $\theta = \operatorname{arcsen}\frac{x}{2}$. Con el ángulo doble:

   $$
   \operatorname{sen} 2\theta = 2\operatorname{sen}\theta\cos\theta = 2 \cdot \frac{x}{2} \cdot \frac{\sqrt{4 - x^2}}{2} = \frac{x\sqrt{4 - x^2}}{2}
   $$

5. Resultado: $2\operatorname{arcsen}\frac{x}{2} + \frac{x\sqrt{4 - x^2}}{2} + C$.

**Resultado final:** $\displaystyle \int \sqrt{4 - x^2}\,dx = 2\operatorname{arcsen}\frac{x}{2} + \frac{x}{2}\sqrt{4 - x^2} + C$
