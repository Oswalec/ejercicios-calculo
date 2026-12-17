---
titulo: "Integrales trigonométricas básicas"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "∫sen x dx = −cos x y ∫sec² x dx = tan x"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int \left(3\operatorname{sen} x - 2\sec^2 x\right)dx$.

## Solución

1. Fórmulas (se leen al revés de las derivadas):

   $$
   \int \operatorname{sen} x\,dx = -\cos x + C, \qquad \int \sec^2 x\,dx = \tan x + C
   $$

   porque $(-\cos x)' = \operatorname{sen} x$ y $(\tan x)' = \sec^2 x$.
2. Separamos por linealidad:

   $$
   \int \left(3\operatorname{sen} x - 2\sec^2 x\right) dx = 3\int \operatorname{sen} x\,dx - 2\int \sec^2 x\,dx
   $$

3. Sustituimos las fórmulas: $3(-\cos x) - 2\tan x = -3\cos x - 2\tan x$.
4. Cuidado con el signo: la integral del seno es **menos** el coseno.
5. Comprobación: $\left(-3\cos x - 2\tan x\right)' = 3\operatorname{sen} x - 2\sec^2 x$.

**Resultado final:** $\displaystyle \int \left(3\operatorname{sen} x - 2\sec^2 x\right)dx = -3\cos x - 2\tan x + C$
