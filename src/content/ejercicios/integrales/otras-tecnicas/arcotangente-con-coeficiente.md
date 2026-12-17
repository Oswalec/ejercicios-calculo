---
titulo: "Arcotangente con coeficiente en x²"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "basico"
metodo: "Factorización del coeficiente y fórmula del arcotangente"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{4 + 9x^2}$.

## Solución

1. Fórmula a la que queremos llegar:

   $$
   \int \frac{du}{a^2 + u^2} = \frac{1}{a}\arctan\frac{u}{a} + C
   $$

2. Escribimos el denominador como suma de cuadrados: $4 + 9x^2 = 2^2 + (3x)^2$, con $a = 2$.
3. Cambio de variable:

   $$
   u = 3x \qquad du = 3\,dx \implies dx = \frac{du}{3}
   $$

4. Sustituimos y aplicamos la fórmula:

   $$
   \int \frac{dx}{4 + 9x^2} = \frac{1}{3}\int \frac{du}{4 + u^2} = \frac{1}{3} \cdot \frac{1}{2}\arctan\frac{u}{2} = \frac{1}{6}\arctan\frac{3x}{2} + C
   $$

5. Comprobación: $\left(\frac{1}{6}\arctan\frac{3x}{2}\right)' = \frac{1}{6} \cdot \frac{3/2}{1 + \frac{9x^2}{4}} = \frac{1}{4} \cdot \frac{4}{4 + 9x^2} = \frac{1}{4 + 9x^2}$.

**Resultado final:** $\displaystyle \int \frac{dx}{4 + 9x^2} = \frac{1}{6}\arctan\frac{3x}{2} + C$
