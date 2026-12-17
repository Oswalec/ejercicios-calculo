---
titulo: "Integral de x³/√(1 − x²)"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = sen θ y potencia impar del seno"
orden: 7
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
      texto: "√(1 − x²)"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "1"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = sen θ: cateto opuesto x, cateto adyacente √(1 − x²) e hipotenusa 1."
---

## Enunciado

Calcula $\displaystyle \int \frac{x^3}{\sqrt{1 - x^2}}\,dx$, para $|x| < 1$.

## Solución

1. El radical $\sqrt{1 - x^2}$ tiene la forma $\sqrt{a^2 - x^2}$ con $a = 1$. Sustitución:

   $$
   x = \operatorname{sen}\theta \qquad dx = \cos\theta\,d\theta \qquad \sqrt{1 - x^2} = \cos\theta
   $$

2. La integral queda en $\theta$:

   $$
   \int \frac{\operatorname{sen}^3\theta \cdot \cos\theta}{\cos\theta}\,d\theta = \int \operatorname{sen}^3\theta\,d\theta
   $$

3. Potencia impar: separamos un $\operatorname{sen}\theta$ y usamos $\operatorname{sen}^2\theta = 1 - \cos^2\theta$. Con $u = \cos\theta$, $du = -\operatorname{sen}\theta\,d\theta$:

   $$
   \int \left(1 - \cos^2\theta\right)\operatorname{sen}\theta\,d\theta = -\int \left(1 - u^2\right) du = -\cos\theta + \frac{\cos^3\theta}{3}
   $$

4. Regreso a $x$ (ver gráfica): $\cos\theta = \sqrt{1 - x^2}$, así que

   $$
   -\sqrt{1 - x^2} + \frac{\left(1 - x^2\right)^{3/2}}{3} = \frac{\sqrt{1 - x^2}}{3}\left[-3 + \left(1 - x^2\right)\right] = -\frac{1}{3}\sqrt{1 - x^2}\left(x^2 + 2\right)
   $$

**Resultado final:** $\displaystyle \int \frac{x^3}{\sqrt{1 - x^2}}\,dx = -\frac{1}{3}\sqrt{1 - x^2}\left(x^2 + 2\right) + C$
