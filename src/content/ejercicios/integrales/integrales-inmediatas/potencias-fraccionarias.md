---
titulo: "Integral con potencias fraccionarias"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "intermedio"
metodo: "Reescritura de radicales como potencias"
orden: 4
---

## Enunciado

Calcula $\displaystyle \int \left(\sqrt{x} + \frac{1}{\sqrt[3]{x}}\right)dx$.

## Solución

1. Escribimos las raíces como potencias ($x > 0$):

   $$
   \sqrt{x} + \frac{1}{\sqrt[3]{x}} = x^{1/2} + x^{-1/3}
   $$

2. Regla de la potencia, $\displaystyle \int x^n\,dx = \frac{x^{n+1}}{n + 1}$:

   $$
   \int x^{1/2}\,dx = \frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}, \qquad \int x^{-1/3}\,dx = \frac{x^{2/3}}{2/3} = \frac{3}{2}x^{2/3}
   $$

3. Sumamos: $\frac{2}{3}x^{3/2} + \frac{3}{2}x^{2/3} + C$.
4. Volvemos a radicales: $x^{3/2} = x\sqrt{x}$ y $x^{2/3} = \sqrt[3]{x^2}$.
5. Comprobación: $\left(\frac{2}{3}x^{3/2} + \frac{3}{2}x^{2/3}\right)' = x^{1/2} + x^{-1/3}$.

**Resultado final:** $\displaystyle \int \left(\sqrt{x} + \frac{1}{\sqrt[3]{x}}\right)dx = \frac{2}{3}x\sqrt{x} + \frac{3}{2}\sqrt[3]{x^2} + C$
