---
titulo: "Fracciones parciales con un factor lineal repetido"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "Descomposición A/(x − 1) + B/(x − 1)²"
orden: 4
---

## Enunciado

Calcula $\displaystyle \int \frac{x + 3}{(x - 1)^2}\,dx$.

## Solución

1. La fracción es propia. El factor $(x - 1)$ está repetido: se incluye **una fracción por cada potencia**, hasta la mayor:

   $$
   \frac{x + 3}{(x - 1)^2} = \frac{A}{x - 1} + \frac{B}{(x - 1)^2}
   $$

2. Multiplicamos por $(x - 1)^2$:

   $$
   x + 3 = A(x - 1) + B
   $$

3. Hallamos los coeficientes:

   $$
   \begin{aligned}
   x = 1 &: \quad 4 = B \\
   \text{coeficiente de } x &: \quad 1 = A
   \end{aligned}
   $$

4. Integramos. El segundo término es una potencia: $\int (x - 1)^{-2}\,dx = -(x - 1)^{-1}$.

   $$
   \int \left(\frac{1}{x - 1} + \frac{4}{(x - 1)^2}\right) dx = \ln|x - 1| - \frac{4}{x - 1} + C
   $$

5. Comprobación: $\left(\ln|x - 1| - \frac{4}{x - 1}\right)' = \frac{1}{x - 1} + \frac{4}{(x - 1)^2} = \frac{(x - 1) + 4}{(x - 1)^2} = \frac{x + 3}{(x - 1)^2}$.

**Resultado final:** $\displaystyle \int \frac{x + 3}{(x - 1)^2}\,dx = \ln|x - 1| - \frac{4}{x - 1} + C$
