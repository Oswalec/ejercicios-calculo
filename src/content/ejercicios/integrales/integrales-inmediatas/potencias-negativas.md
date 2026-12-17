---
titulo: "Integral con potencias negativas"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "Reescritura con exponentes negativos y regla de la potencia"
orden: 3
---

## Enunciado

Calcula $\displaystyle \int \left(\frac{2}{x^3} + \frac{1}{x^2}\right)dx$.

## Solución

1. Para usar la regla de la potencia, escribimos cada fracción como potencia negativa ($x \neq 0$):

   $$
   \frac{2}{x^3} + \frac{1}{x^2} = 2x^{-3} + x^{-2}
   $$

2. Regla de la potencia, $\displaystyle \int x^n\,dx = \frac{x^{n+1}}{n + 1}$ (válida porque $n \neq -1$):

   $$
   \int 2x^{-3}\,dx = 2 \cdot \frac{x^{-2}}{-2} = -x^{-2}, \qquad \int x^{-2}\,dx = \frac{x^{-1}}{-1} = -x^{-1}
   $$

3. Volvemos a escribir como fracciones: $-\frac{1}{x^2} - \frac{1}{x} + C$.
4. Comprobación: $\left(-x^{-2} - x^{-1}\right)' = 2x^{-3} + x^{-2} = \frac{2}{x^3} + \frac{1}{x^2}$.

**Resultado final:** $\displaystyle \int \left(\frac{2}{x^3} + \frac{1}{x^2}\right)dx = -\frac{1}{x^2} - \frac{1}{x} + C$
