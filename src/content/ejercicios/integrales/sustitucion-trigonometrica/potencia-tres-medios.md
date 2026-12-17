---
titulo: "Integral de 1/(x² + 9)^(3/2)"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = 3 tan θ"
orden: 4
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
      texto: "3"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "√(x² + 9)"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = 3 tan θ: cateto opuesto x, cateto adyacente 3 e hipotenusa √(x² + 9)."
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{\left(x^2 + 9\right)^{3/2}}$.

## Solución

1. $\left(x^2 + 9\right)^{3/2} = \left(\sqrt{x^2 + 9}\right)^3$ contiene la forma $\sqrt{x^2 + a^2}$ con $a = 3$. Sustitución:

   $$
   x = 3\tan\theta \qquad dx = 3\sec^2\theta\,d\theta \qquad \left(x^2 + 9\right)^{3/2} = \left(9\sec^2\theta\right)^{3/2} = 27\sec^3\theta
   $$

2. La integral queda en $\theta$, y $\frac{1}{\sec\theta} = \cos\theta$:

   $$
   \int \frac{3\sec^2\theta}{27\sec^3\theta}\,d\theta = \frac{1}{9}\int \cos\theta\,d\theta = \frac{1}{9}\operatorname{sen}\theta
   $$

3. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\tan\theta = \frac{x}{3}$ da cateto opuesto $x$, adyacente $3$ e hipotenusa $\sqrt{x^2 + 9}$. Entonces

   $$
   \operatorname{sen}\theta = \frac{x}{\sqrt{x^2 + 9}}
   $$

4. Resultado: $\frac{x}{9\sqrt{x^2 + 9}} + C$.
5. Comprobación: $\left(\frac{x}{9\sqrt{x^2 + 9}}\right)' = \frac{1}{9} \cdot \frac{\sqrt{x^2 + 9} - \frac{x^2}{\sqrt{x^2 + 9}}}{x^2 + 9} = \frac{1}{9} \cdot \frac{9}{\left(x^2 + 9\right)^{3/2}} = \frac{1}{\left(x^2 + 9\right)^{3/2}}$.

**Resultado final:** $\displaystyle \int \frac{dx}{\left(x^2 + 9\right)^{3/2}} = \frac{x}{9\sqrt{x^2 + 9}} + C$
