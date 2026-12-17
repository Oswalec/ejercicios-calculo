---
titulo: "Factor lineal y factor cuadrático irreducible"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "avanzado"
metodo: "Descomposición y separación en logaritmo y arcotangente"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int \frac{3x + 1}{(x - 1)\left(x^2 + 1\right)}\,dx$.

## Solución

1. La fracción es propia. Un factor lineal y uno cuadrático irreducible ($x^2 + 1$ no tiene raíces reales):

   $$
   \frac{3x + 1}{(x - 1)\left(x^2 + 1\right)} = \frac{A}{x - 1} + \frac{Bx + C}{x^2 + 1}
   $$

2. Multiplicamos por el denominador:

   $$
   3x + 1 = A\left(x^2 + 1\right) + (Bx + C)(x - 1)
   $$

3. Hallamos los coeficientes:

   $$
   \begin{aligned}
   x = 1 &: \quad 4 = 2A \implies A = 2 \\
   x^2 &: \quad 0 = A + B \implies B = -2 \\
   \text{término constante} &: \quad 1 = A - C \implies C = 1
   \end{aligned}
   $$

4. Separamos la fracción cuadrática en dos: una para logaritmo y otra para arcotangente:

   $$
   \frac{2}{x - 1} - \frac{2x}{x^2 + 1} + \frac{1}{x^2 + 1}
   $$

5. Integramos (en el segundo término, $u = x^2 + 1$, $du = 2x\,dx$):

   $$
   2\ln|x - 1| - \ln\left(x^2 + 1\right) + \arctan x + C
   $$

**Resultado final:** $\displaystyle \int \frac{3x + 1}{(x - 1)(x^2 + 1)}\,dx = 2\ln|x - 1| - \ln\left(x^2 + 1\right) + \arctan x + C$
