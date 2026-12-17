---
titulo: "Fracciones parciales con tres factores lineales"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "Factorización del denominador y valores convenientes"
orden: 3
---

## Enunciado

Calcula $\displaystyle \int \frac{x^2 + 2x - 1}{x^3 - x}\,dx$.

## Solución

1. La fracción es propia (grado $2 < 3$). Factorizamos el denominador:

   $$
   x^3 - x = x\left(x^2 - 1\right) = x(x - 1)(x + 1)
   $$

2. Tres factores lineales distintos, tres fracciones:

   $$
   \frac{x^2 + 2x - 1}{x(x - 1)(x + 1)} = \frac{A}{x} + \frac{B}{x - 1} + \frac{C}{x + 1}
   $$

3. Multiplicamos por el denominador:

   $$
   x^2 + 2x - 1 = A(x - 1)(x + 1) + Bx(x + 1) + Cx(x - 1)
   $$

4. Damos a $x$ los valores que anulan cada factor:

   $$
   \begin{aligned}
   x = 0 &: \quad -1 = -A \implies A = 1 \\
   x = 1 &: \quad 2 = 2B \implies B = 1 \\
   x = -1 &: \quad -2 = 2C \implies C = -1
   \end{aligned}
   $$

5. Integramos término a término:

   $$
   \int \left(\frac{1}{x} + \frac{1}{x - 1} - \frac{1}{x + 1}\right) dx = \ln|x| + \ln|x - 1| - \ln|x + 1| + C
   $$

6. Con las propiedades del logaritmo se puede escribir como $\ln\left|\frac{x(x - 1)}{x + 1}\right| + C$.

**Resultado final:** $\ln|x| + \ln|x - 1| - \ln|x + 1| + C = \ln\left|\dfrac{x(x - 1)}{x + 1}\right| + C$
