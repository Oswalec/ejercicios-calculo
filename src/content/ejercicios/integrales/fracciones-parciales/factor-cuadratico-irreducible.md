---
titulo: "Fracciones parciales con un factor cuadrático irreducible"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "Descomposición A/x + (Bx + C)/(x² + 1)"
orden: 6
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{x\left(x^2 + 1\right)}$.

## Solución

1. La fracción es propia. El factor $x^2 + 1$ es **irreducible** (no tiene raíces reales), así que su numerador debe ser lineal, $Bx + C$:

   $$
   \frac{1}{x\left(x^2 + 1\right)} = \frac{A}{x} + \frac{Bx + C}{x^2 + 1}
   $$

2. Multiplicamos por $x\left(x^2 + 1\right)$ y ordenamos por potencias de $x$:

   $$
   1 = A\left(x^2 + 1\right) + (Bx + C)x = (A + B)x^2 + Cx + A
   $$

3. Comparamos coeficientes:

   $$
   \begin{aligned}
   \text{término constante} &: \quad A = 1 \\
   x^2 &: \quad A + B = 0 \implies B = -1 \\
   x &: \quad C = 0
   \end{aligned}
   $$

4. Integramos. El segundo término se resuelve con $u = x^2 + 1$, $du = 2x\,dx$:

   $$
   \int \left(\frac{1}{x} - \frac{x}{x^2 + 1}\right) dx = \ln|x| - \frac{1}{2}\ln\left(x^2 + 1\right) + C
   $$

**Resultado final:** $\displaystyle \int \frac{dx}{x\left(x^2 + 1\right)} = \ln|x| - \frac{1}{2}\ln\left(x^2 + 1\right) + C$
