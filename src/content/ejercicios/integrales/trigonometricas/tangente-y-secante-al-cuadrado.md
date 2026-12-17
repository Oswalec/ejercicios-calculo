---
titulo: "Potencia de tangente por sec² x"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Sustitución u = tan x"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int \tan^3 x\sec^2 x\,dx$.

## Solución

1. Idea: $\sec^2 x$ es la derivada de $\tan x$, y el resto es una potencia de $\tan x$.
2. Cambio de variable:

   $$
   u = \tan x \qquad du = \sec^2 x\,dx
   $$

3. Sustituimos e integramos:

   $$
   \int \tan^3 x \cdot \sec^2 x\,dx = \int u^3\,du = \frac{u^4}{4} + C
   $$

4. Regresamos a $x$: $\frac{\tan^4 x}{4} + C$.
5. Comprobación: $\left(\frac{\tan^4 x}{4}\right)' = \tan^3 x \cdot \sec^2 x$.

**Resultado final:** $\displaystyle \int \tan^3 x\sec^2 x\,dx = \frac{\tan^4 x}{4} + C$
