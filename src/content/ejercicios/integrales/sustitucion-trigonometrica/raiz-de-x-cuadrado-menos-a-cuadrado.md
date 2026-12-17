---
titulo: "Integral de 1/√(x² − 9) con x = 3 sec θ"
tema: "integrales"
seccion: "sustitucion-trigonometrica"
dificultad: "intermedio"
metodo: "Sustitución x = a sec θ"
orden: 5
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
      texto: "√(x² − 9)"
    - x: 1.9
      y: 2.3
      texto: "x"
    - x: 1.1
      y: 0.3
      texto: "θ"
  descripcion: "Triángulo rectángulo de referencia para x = 3 sec θ: cateto opuesto √(x² − 9), cateto adyacente 3 e hipotenusa x."
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{\sqrt{x^2 - 9}}$, para $x > 3$.

## Solución

1. Elección de la sustitución según la forma del radical:

   | Radical | Sustitución | Identidad |
   | --- | --- | --- |
   | $\sqrt{a^2 - x^2}$ | $x = a\operatorname{sen}\theta$ | $1 - \operatorname{sen}^2\theta = \cos^2\theta$ |
   | $\sqrt{a^2 + x^2}$ | $x = a\tan\theta$ | $1 + \tan^2\theta = \sec^2\theta$ |
   | $\sqrt{x^2 - a^2}$ | $x = a\sec\theta$ | $\sec^2\theta - 1 = \tan^2\theta$ |

   Aquí aparece $\sqrt{x^2 - a^2}$ con $a = 3$.
2. Sustitución; como $x > 3$, tomamos $\theta \in \left(0, \frac{\pi}{2}\right)$ (así $\tan\theta > 0$):

   $$
   x = 3\sec\theta \qquad dx = 3\sec\theta\tan\theta\,d\theta \qquad \sqrt{x^2 - 9} = \sqrt{9\tan^2\theta} = 3\tan\theta
   $$

3. La integral queda en $\theta$:

   $$
   \int \frac{3\sec\theta\tan\theta}{3\tan\theta}\,d\theta = \int \sec\theta\,d\theta = \ln|\sec\theta + \tan\theta|
   $$

4. Regreso a $x$ con el triángulo de referencia (ver gráfica): $\sec\theta = \frac{x}{3}$ y $\tan\theta = \frac{\sqrt{x^2 - 9}}{3}$:

   $$
   \ln\left|\frac{x + \sqrt{x^2 - 9}}{3}\right| = \ln\left(x + \sqrt{x^2 - 9}\right) - \ln 3
   $$

5. Absorbiendo $-\ln 3$ en la constante: $\ln\left(x + \sqrt{x^2 - 9}\right) + C$ (el argumento es positivo para $x > 3$).

**Resultado final:** $\displaystyle \int \frac{dx}{\sqrt{x^2 - 9}} = \ln\left(x + \sqrt{x^2 - 9}\right) + C$, para $x > 3$.
