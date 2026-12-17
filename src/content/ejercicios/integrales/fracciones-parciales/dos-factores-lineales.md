---
titulo: "Fracciones parciales con dos factores lineales"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "basico"
metodo: "Descomposición A/(x − a) + B/(x − b) por valores convenientes"
orden: 2
---

## Enunciado

Calcula $\displaystyle \int \frac{5x - 1}{(x + 1)(x - 2)}\,dx$.

## Solución

1. La fracción es propia (grado $1 <$ grado $2$) y el denominador ya está factorizado en dos factores lineales distintos.
2. Descomposición:

   $$
   \frac{5x - 1}{(x + 1)(x - 2)} = \frac{A}{x + 1} + \frac{B}{x - 2}
   $$

3. Multiplicamos por $(x + 1)(x - 2)$:

   $$
   5x - 1 = A(x - 2) + B(x + 1)
   $$

4. Damos a $x$ los valores que anulan cada factor:

   $$
   \begin{aligned}
   x = 2 &: \quad 9 = 3B \implies B = 3 \\
   x = -1 &: \quad -6 = -3A \implies A = 2
   \end{aligned}
   $$

5. Integramos término a término:

   $$
   \int \left(\frac{2}{x + 1} + \frac{3}{x - 2}\right) dx = 2\ln|x + 1| + 3\ln|x - 2| + C
   $$

6. Comprobación: $\frac{2}{x + 1} + \frac{3}{x - 2} = \frac{2(x - 2) + 3(x + 1)}{(x + 1)(x - 2)} = \frac{5x - 1}{(x + 1)(x - 2)}$.

**Resultado final:** $\displaystyle \int \frac{5x - 1}{(x + 1)(x - 2)}\,dx = 2\ln|x + 1| + 3\ln|x - 2| + C$
