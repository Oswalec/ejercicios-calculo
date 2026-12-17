---
titulo: "La integral de 1/x"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "intermedio"
metodo: "División término a término y ∫dx/x = ln|x|"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int \frac{x^2 + 3}{x}\,dx$.

## Solución

1. Dividimos término a término ($x \neq 0$):

   $$
   \frac{x^2 + 3}{x} = \frac{x^2}{x} + \frac{3}{x} = x + \frac{3}{x}
   $$

2. Primer término, regla de la potencia: $\int x\,dx = \frac{x^2}{2}$.
3. Segundo término: la regla de la potencia no sirve para $n = -1$ (daría división entre $0$). En su lugar se usa

   $$
   \int \frac{dx}{x} = \ln|x| + C
   $$

   así que $\int \frac{3}{x}\,dx = 3\ln|x|$.
4. Sumamos: $\frac{x^2}{2} + 3\ln|x| + C$.
5. Comprobación: $\left(\frac{x^2}{2} + 3\ln|x|\right)' = x + \frac{3}{x}$.

**Resultado final:** $\displaystyle \int \frac{x^2 + 3}{x}\,dx = \frac{x^2}{2} + 3\ln|x| + C$
