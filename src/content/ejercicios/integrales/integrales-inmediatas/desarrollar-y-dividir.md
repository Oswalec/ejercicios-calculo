---
titulo: "Integral que da un logaritmo tras desarrollar"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "intermedio"
metodo: "Desarrollo algebraico e integrales inmediatas"
orden: 7
---

## Enunciado

Calcula $\displaystyle \int \frac{(x + 1)^2}{x}\,dx$.

## Solución

1. No hay fórmula directa para un cociente; primero lo convertimos en una suma. Desarrollamos el numerador:

   $$
   (x + 1)^2 = x^2 + 2x + 1
   $$

2. Dividimos cada término entre $x$ ($x \neq 0$):

   $$
   \frac{x^2 + 2x + 1}{x} = x + 2 + \frac{1}{x}
   $$

3. Integramos término a término:

   $$
   \int \left(x + 2 + \frac{1}{x}\right) dx = \frac{x^2}{2} + 2x + \ln|x| + C
   $$

4. Comprobación: $\left(\frac{x^2}{2} + 2x + \ln|x|\right)' = x + 2 + \frac{1}{x} = \frac{(x + 1)^2}{x}$.

**Resultado final:** $\displaystyle \int \frac{(x + 1)^2}{x}\,dx = \frac{x^2}{2} + 2x + \ln|x| + C$
