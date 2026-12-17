---
titulo: "Fracción impropia: dividir antes de descomponer"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "División de polinomios"
orden: 7
---

## Enunciado

Calcula $\displaystyle \int \frac{x^3 + x + 1}{x^2 + 1}\,dx$.

## Solución

1. La fracción es **impropia** (grado del numerador $3 \ge$ grado del denominador $2$). Antes de descomponer hay que dividir los polinomios.
2. División: $x^3 + x + 1 = x\left(x^2 + 1\right) + 1$, es decir, cociente $x$ y resto $1$:

   $$
   \frac{x^3 + x + 1}{x^2 + 1} = x + \frac{1}{x^2 + 1}
   $$

3. La fracción que queda ya es propia y es inmediata. Integramos:

   $$
   \int \left(x + \frac{1}{x^2 + 1}\right) dx = \frac{x^2}{2} + \arctan x + C
   $$

4. Comprobación: $\left(\frac{x^2}{2} + \arctan x\right)' = x + \frac{1}{x^2 + 1} = \frac{x\left(x^2 + 1\right) + 1}{x^2 + 1} = \frac{x^3 + x + 1}{x^2 + 1}$.

**Resultado final:** $\displaystyle \int \frac{x^3 + x + 1}{x^2 + 1}\,dx = \frac{x^2}{2} + \arctan x + C$
