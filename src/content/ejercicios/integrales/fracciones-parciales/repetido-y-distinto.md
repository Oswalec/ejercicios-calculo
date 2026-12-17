---
titulo: "Factor repetido x² junto a un factor distinto"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "Descomposición A/x + B/x² + C/(x + 1)"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{x^2(x + 1)}$.

## Solución

1. La fracción es propia. El factor $x$ aparece al cuadrado (necesita $\frac{A}{x}$ y $\frac{B}{x^2}$) y $x + 1$ es simple:

   $$
   \frac{1}{x^2(x + 1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x + 1}
   $$

2. Multiplicamos por $x^2(x + 1)$:

   $$
   1 = Ax(x + 1) + B(x + 1) + Cx^2
   $$

3. Hallamos los coeficientes:

   $$
   \begin{aligned}
   x = 0 &: \quad 1 = B \\
   x = -1 &: \quad 1 = C \\
   x^2 &: \quad 0 = A + C \implies A = -1
   \end{aligned}
   $$

4. Integramos término a término ($\int x^{-2}\,dx = -x^{-1}$):

   $$
   \int \left(-\frac{1}{x} + \frac{1}{x^2} + \frac{1}{x + 1}\right) dx = -\ln|x| - \frac{1}{x} + \ln|x + 1| + C
   $$

5. Juntamos los logaritmos: $\ln|x + 1| - \ln|x| = \ln\left|\frac{x + 1}{x}\right|$.

**Resultado final:** $\displaystyle \int \frac{dx}{x^2(x + 1)} = \ln\left|\frac{x + 1}{x}\right| - \frac{1}{x} + C$
