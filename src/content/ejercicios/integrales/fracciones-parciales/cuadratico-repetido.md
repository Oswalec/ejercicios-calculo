---
titulo: "Fracciones parciales con un factor cuadrático repetido"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "avanzado"
metodo: "Descomposición (Ax + B)/(x² + 1) + (Cx + D)/(x² + 1)²"
orden: 10
---

## Enunciado

Calcula $\displaystyle \int \frac{x^3 + 2x}{\left(x^2 + 1\right)^2}\,dx$.

## Solución

1. La fracción es propia (grado $3 < 4$). El factor irreducible $x^2 + 1$ está al cuadrado: una fracción por cada potencia, con numeradores lineales:

   $$
   \frac{x^3 + 2x}{\left(x^2 + 1\right)^2} = \frac{Ax + B}{x^2 + 1} + \frac{Cx + D}{\left(x^2 + 1\right)^2}
   $$

2. Multiplicamos por $\left(x^2 + 1\right)^2$ y desarrollamos:

   $$
   x^3 + 2x = (Ax + B)\left(x^2 + 1\right) + Cx + D = Ax^3 + Bx^2 + (A + C)x + (B + D)
   $$

3. Comparamos coeficientes:

   $$
   \begin{aligned}
   x^3 &: \quad A = 1 \\
   x^2 &: \quad B = 0 \\
   x &: \quad A + C = 2 \implies C = 1 \\
   \text{término constante} &: \quad B + D = 0 \implies D = 0
   \end{aligned}
   $$

4. El integrando es $\frac{x}{x^2 + 1} + \frac{x}{\left(x^2 + 1\right)^2}$. Con $u = x^2 + 1$, $du = 2x\,dx$:

   $$
   \frac{1}{2}\int \frac{du}{u} + \frac{1}{2}\int u^{-2}\,du = \frac{1}{2}\ln u - \frac{1}{2u} + C
   $$

5. Regresamos a $x$: $\frac{1}{2}\ln\left(x^2 + 1\right) - \frac{1}{2\left(x^2 + 1\right)} + C$.

**Resultado final:** $\displaystyle \int \frac{x^3 + 2x}{(x^2 + 1)^2}\,dx = \frac{1}{2}\ln\left(x^2 + 1\right) - \frac{1}{2\left(x^2 + 1\right)} + C$
