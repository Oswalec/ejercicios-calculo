---
titulo: "Fracciones parciales con factores lineales"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "avanzado"
metodo: "Fracciones parciales con factores lineales distintos"
orden: 1
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int \frac{1}{x^2 - 1}\,dx
$$

## Solución

1. La fracción es propia (grado del numerador $0 <$ grado del denominador $2$). Factorizamos el denominador como diferencia de cuadrados:

   $$
   x^2 - 1 = (x - 1)(x + 1)
   $$

2. Dos factores lineales distintos dan dos fracciones simples:

   $$
   \frac{1}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1}
   $$

3. Multiplicamos por $(x - 1)(x + 1)$ para quitar denominadores:

   $$
   1 = A(x + 1) + B(x - 1)
   $$

4. Damos a $x$ los valores que anulan cada factor:

   $$
   \begin{aligned}
   x = 1 &: \quad 1 = 2A \implies A = \tfrac{1}{2} \\
   x = -1 &: \quad 1 = -2B \implies B = -\tfrac{1}{2}
   \end{aligned}
   $$

5. Integramos cada término con $\int \frac{du}{u} = \ln|u|$:

   $$
   \int \left(\frac{1/2}{x - 1} - \frac{1/2}{x + 1}\right) dx = \frac{1}{2}\ln|x - 1| - \frac{1}{2}\ln|x + 1| + C
   $$

6. Por la propiedad $\ln a - \ln b = \ln\frac{a}{b}$: $\frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C$.

**Resultado final:** $\displaystyle \int \frac{1}{x^2 - 1}\,dx = \frac{1}{2} \ln\left|\frac{x - 1}{x + 1}\right| + C$
