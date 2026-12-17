---
titulo: "Regreso a x con el triángulo de referencia"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = 2 tan θ y triángulo de referencia"
orden: 10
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
      texto: "2"
    - x: 5.4
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "√(x² + 4)"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = 2 tan θ: cateto opuesto x, cateto adyacente 2 e hipotenusa √(x² + 4)."
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{x^2\sqrt{x^2 + 4}}$, para $x > 0$.

## Solución

1. El radical $\sqrt{x^2 + 4}$ tiene la forma $\sqrt{x^2 + a^2}$ con $a = 2$. Sustitución, con $\theta \in \left(0, \frac{\pi}{2}\right)$ porque $x > 0$:

   $$
   x = 2\tan\theta \qquad dx = 2\sec^2\theta\,d\theta \qquad \sqrt{x^2 + 4} = 2\sec\theta
   $$

2. La integral queda en $\theta$:

   $$
   \int \frac{2\sec^2\theta}{4\tan^2\theta \cdot 2\sec\theta}\,d\theta = \frac{1}{4}\int \frac{\sec\theta}{\tan^2\theta}\,d\theta
   $$

3. Pasamos a senos y cosenos: $\frac{\sec\theta}{\tan^2\theta} = \frac{1}{\cos\theta} \cdot \frac{\cos^2\theta}{\operatorname{sen}^2\theta} = \frac{\cos\theta}{\operatorname{sen}^2\theta}$.
4. Sustitución $u = \operatorname{sen}\theta$, $du = \cos\theta\,d\theta$:

   $$
   \frac{1}{4}\int u^{-2}\,du = -\frac{1}{4u} = -\frac{1}{4\operatorname{sen}\theta}
   $$

5. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\tan\theta = \frac{x}{2}$ da cateto opuesto $x$, adyacente $2$ e hipotenusa $\sqrt{x^2 + 4}$. Entonces $\operatorname{sen}\theta = \frac{x}{\sqrt{x^2 + 4}}$ y

   $$
   -\frac{1}{4\operatorname{sen}\theta} = -\frac{\sqrt{x^2 + 4}}{4x}
   $$

**Resultado final:** $\displaystyle \int \frac{dx}{x^2\sqrt{x^2 + 4}} = -\frac{\sqrt{x^2 + 4}}{4x} + C$
