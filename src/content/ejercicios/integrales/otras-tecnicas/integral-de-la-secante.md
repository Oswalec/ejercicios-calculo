---
titulo: "Integral de la secante con un truco algebraico"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "intermedio"
metodo: "Multiplicar por (sec x + tan x)/(sec x + tan x)"
orden: 10
---

## Enunciado

Calcula $\displaystyle \int \sec x\,dx$.

## Solución

1. Truco: multiplicamos y dividimos por $\sec x + \tan x$:

   $$
   \int \sec x\,dx = \int \frac{\sec x\left(\sec x + \tan x\right)}{\sec x + \tan x}\,dx = \int \frac{\sec^2 x + \sec x\tan x}{\sec x + \tan x}\,dx
   $$

2. Ahora el numerador es exactamente la derivada del denominador:

   $$
   \left(\sec x + \tan x\right)' = \sec x\tan x + \sec^2 x
   $$

3. Cambio de variable:

   $$
   u = \sec x + \tan x \qquad du = \left(\sec x\tan x + \sec^2 x\right) dx
   $$

4. Sustituimos e integramos:

   $$
   \int \frac{du}{u} = \ln|u| + C = \ln|\sec x + \tan x| + C
   $$

5. Es coherente con la derivada calculada en la sección 4.6: $\left(\ln|\sec x + \tan x|\right)' = \sec x$.

**Resultado final:** $\displaystyle \int \sec x\,dx = \ln|\sec x + \tan x| + C$
