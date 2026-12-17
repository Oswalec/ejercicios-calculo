---
titulo: "Integral de 1/√(x² + 4) con x = 2 tan θ"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = a tan θ"
orden: 3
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
    - x: 5.6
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

Calcula $\displaystyle \int \frac{dx}{\sqrt{x^2 + 4}}$.

## Solución

1. Elección de la sustitución según la forma del radical:

   | Radical | Sustitución | Identidad |
   | --- | --- | --- |
   | $\sqrt{a^2 - x^2}$ | $x = a\operatorname{sen}\theta$ | $1 - \operatorname{sen}^2\theta = \cos^2\theta$ |
   | $\sqrt{a^2 + x^2}$ | $x = a\tan\theta$ | $1 + \tan^2\theta = \sec^2\theta$ |
   | $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ |

   Aquí aparece $\sqrt{x^2 + a^2}$ con $a = 2$.
2. Sustitución, con $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (así $\sec\theta > 0$):

   $$
   x = 2\tan\theta \qquad dx = 2\sec^2\theta\,d\theta \qquad \sqrt{x^2 + 4} = \sqrt{4\sec^2\theta} = 2\sec\theta
   $$

3. La integral queda en $\theta$:

   $$
   \int \frac{2\sec^2\theta}{2\sec\theta}\,d\theta = \int \sec\theta\,d\theta = \ln|\sec\theta + \tan\theta|
   $$

4. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\tan\theta = \frac{x}{2}$ y $\sec\theta = \frac{\sqrt{x^2 + 4}}{2}$:

   $$
   \ln\left|\frac{\sqrt{x^2 + 4}}{2} + \frac{x}{2}\right| = \ln\left|x + \sqrt{x^2 + 4}\right| - \ln 2
   $$

5. Como $-\ln 2$ es constante, se absorbe en $C$. Además $x + \sqrt{x^2 + 4} > 0$ siempre (porque $\sqrt{x^2 + 4} > |x|$), así que no hace falta el valor absoluto: $\ln\left(x + \sqrt{x^2 + 4}\right) + C$.

**Resultado final:** $\displaystyle \int \frac{dx}{\sqrt{x^2 + 4}} = \ln\left(x + \sqrt{x^2 + 4}\right) + C$
