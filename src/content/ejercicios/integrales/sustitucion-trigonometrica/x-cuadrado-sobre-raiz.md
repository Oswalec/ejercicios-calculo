---
titulo: "Integral de x²/√(4 − x²)"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "avanzado"
metodo: "Sustitución x = 2 sen θ y reducción de potencia"
orden: 9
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

Calcula $\displaystyle \int \frac{x^2}{\sqrt{4 - x^2}}\,dx$, para $|x| < 2$.

## Solución

1. El radical $\sqrt{4 - x^2}$ tiene la forma $\sqrt{a^2 - x^2}$ con $a = 2$. Sustitución:

   $$
   x = 2\operatorname{sen}\theta \qquad dx = 2\cos\theta\,d\theta \qquad \sqrt{4 - x^2} = 2\cos\theta
   $$

2. La integral queda en $\theta$ (se cancela $2\cos\theta$):

   $$
   \int \frac{4\operatorname{sen}^2\theta \cdot 2\cos\theta}{2\cos\theta}\,d\theta = 4\int \operatorname{sen}^2\theta\,d\theta
   $$

3. Reducción de potencia, $\operatorname{sen}^2\theta = \frac{1 - \cos 2\theta}{2}$:

   $$
   4\int \operatorname{sen}^2\theta\,d\theta = 2\int \left(1 - \cos 2\theta\right) d\theta = 2\theta - \operatorname{sen} 2\theta
   $$

4. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\theta = \operatorname{arcsen}\frac{x}{2}$ y

   $$
   \operatorname{sen} 2\theta = 2\operatorname{sen}\theta\cos\theta = 2 \cdot \frac{x}{2} \cdot \frac{\sqrt{4 - x^2}}{2} = \frac{x\sqrt{4 - x^2}}{2}
   $$

5. Resultado: $2\operatorname{arcsen}\frac{x}{2} - \frac{x\sqrt{4 - x^2}}{2} + C$.

**Resultado final:** $\displaystyle \int \frac{x^2}{\sqrt{4 - x^2}}\,dx = 2\operatorname{arcsen}\frac{x}{2} - \frac{x}{2}\sqrt{4 - x^2} + C$
