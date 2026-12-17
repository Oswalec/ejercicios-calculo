---
titulo: "Integral de 1/(x²√(9 − x²))"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = 3 sen θ y triángulo de referencia"
orden: 2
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
      texto: "√(9 − x²)"
    - x: 5.6
      y: 1.75
      texto: "x"
    - x: 1.9
      y: 2.3
      texto: "3"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = 3 sen θ: cateto opuesto x, cateto adyacente √(9 − x²) e hipotenusa 3."
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{x^2\sqrt{9 - x^2}}$, para $0 < |x| < 3$.

## Solución

1. El radical $\sqrt{9 - x^2}$ tiene la forma $\sqrt{a^2 - x^2}$ con $a = 3$. Sustitución:

   $$
   x = 3\operatorname{sen}\theta \qquad dx = 3\cos\theta\,d\theta \qquad \sqrt{9 - x^2} = 3\cos\theta
   $$

2. La integral queda en $\theta$ (se cancela $3\cos\theta$):

   $$
   \int \frac{3\cos\theta\,d\theta}{9\operatorname{sen}^2\theta \cdot 3\cos\theta} = \frac{1}{9}\int \csc^2\theta\,d\theta = -\frac{1}{9}\cot\theta
   $$

   porque $(\cot\theta)' = -\csc^2\theta$.
3. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\operatorname{sen}\theta = \frac{x}{3}$ da cateto opuesto $x$, hipotenusa $3$ y cateto adyacente $\sqrt{9 - x^2}$. Entonces

   $$
   \cot\theta = \frac{\text{adyacente}}{\text{opuesto}} = \frac{\sqrt{9 - x^2}}{x}
   $$

4. Resultado: $-\frac{\sqrt{9 - x^2}}{9x} + C$.

**Resultado final:** $\displaystyle \int \frac{dx}{x^2\sqrt{9 - x^2}} = -\frac{\sqrt{9 - x^2}}{9x} + C$
