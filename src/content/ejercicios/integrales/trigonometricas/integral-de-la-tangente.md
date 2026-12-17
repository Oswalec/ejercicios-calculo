---
titulo: "Integral de la tangente"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Reescritura como cociente y sustitución u = cos x"
orden: 7
---

## Enunciado

Calcula $\displaystyle \int \tan x\,dx$.

## Solución

1. Escribimos la tangente como cociente:

   $$
   \tan x = \frac{\operatorname{sen} x}{\cos x}
   $$

   El numerador es, salvo el signo, la derivada del denominador.
2. Cambio de variable:

   $$
   u = \cos x \qquad du = -\operatorname{sen} x\,dx
   $$

3. Sustituimos e integramos:

   $$
   \int \frac{\operatorname{sen} x}{\cos x}\,dx = -\int \frac{du}{u} = -\ln|u| + C = -\ln|\cos x| + C
   $$

4. Otra forma, por propiedades del logaritmo:

   $$
   -\ln|\cos x| = \ln\left|\frac{1}{\cos x}\right| = \ln|\sec x|
   $$

5. Comprobación: $\left(-\ln|\cos x|\right)' = -\frac{-\operatorname{sen} x}{\cos x} = \tan x$.

**Resultado final:** $\displaystyle \int \tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C$
