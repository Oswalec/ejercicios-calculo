---
titulo: "Sustitución en una integral racional: u'/u"
tema: "integrales"
seccion: "sustitucion"
dificultad: "basico"
metodo: "Sustitución u = denominador"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int \frac{2x + 1}{x^2 + x + 5}\,dx$.

## Solución

1. Idea: el numerador es exactamente la derivada del denominador, porque $\left(x^2 + x + 5\right)' = 2x + 1$.
2. Cambio de variable:

   $$
   u = x^2 + x + 5 \qquad du = (2x + 1)\,dx
   $$

3. Sustituimos e integramos:

   $$
   \int \frac{(2x + 1)\,dx}{x^2 + x + 5} = \int \frac{du}{u} = \ln|u| + C
   $$

4. Signo del denominador, completando el cuadrado:

   $$
   x^2 + x + 5 = \left(x + \frac{1}{2}\right)^2 + \frac{19}{4} > 0
   $$

   Como siempre es positivo, el valor absoluto no es necesario.
5. Regresamos a $x$: $\ln\left(x^2 + x + 5\right) + C$.

**Resultado final:** $\displaystyle \int \frac{2x + 1}{x^2 + x + 5}\,dx = \ln\left(x^2 + x + 5\right) + C$
