---
titulo: "Derivada de la tangente con la regla del cociente"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Regla del cociente e identidad pitagórica"
orden: 2
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\tan x = \sec^2 x$.

## Solución

1. Escribimos la tangente como cociente ($\cos x \neq 0$):

   $$
   \tan x = \frac{\operatorname{sen} x}{\cos x}
   $$

2. Regla del cociente:

   $$
   \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
   $$

   $$
   \begin{aligned}
   u &= \operatorname{sen} x & v &= \cos x \\
   u' &= \cos x & v' &= -\operatorname{sen} x
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   \frac{d}{dx}\tan x = \frac{\cos x \cdot \cos x - \operatorname{sen} x \cdot \left(-\operatorname{sen} x\right)}{\cos^2 x} = \frac{\cos^2 x + \operatorname{sen}^2 x}{\cos^2 x}
   $$

4. Identidad pitagórica en el numerador: $\cos^2 x + \operatorname{sen}^2 x = 1$. Entonces

   $$
   \frac{d}{dx}\tan x = \frac{1}{\cos^2 x} = \sec^2 x
   $$

**Resultado final:** $\dfrac{d}{dx}\tan x = \sec^2 x$
