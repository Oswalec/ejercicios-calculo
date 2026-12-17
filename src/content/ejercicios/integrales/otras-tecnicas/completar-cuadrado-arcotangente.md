---
titulo: "Completar el cuadrado para obtener un arcotangente"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "basico"
metodo: "Completación de cuadrados"
orden: 4
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{x^2 + 4x + 5}$.

## Solución

1. El denominador no se factoriza en los reales: su discriminante es $16 - 20 = -4 < 0$. En lugar de fracciones parciales, completamos el cuadrado:

   $$
   x^2 + 4x + 5 = \left(x^2 + 4x + 4\right) + 1 = (x + 2)^2 + 1
   $$

2. Fórmula a la que queremos llegar:

   $$
   \int \frac{du}{u^2 + 1} = \arctan u + C
   $$

3. Cambio de variable $u = x + 2$, $du = dx$:

   $$
   \int \frac{dx}{(x + 2)^2 + 1} = \int \frac{du}{u^2 + 1} = \arctan u + C
   $$

4. Regresamos a $x$: $\arctan(x + 2) + C$.
5. Comprobación: $\left[\arctan(x + 2)\right]' = \frac{1}{(x + 2)^2 + 1} = \frac{1}{x^2 + 4x + 5}$.

**Resultado final:** $\displaystyle \int \frac{dx}{x^2 + 4x + 5} = \arctan(x + 2) + C$
