---
titulo: "Derivada de ln(sec x + tan x)"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "avanzado"
metodo: "Regla de la cadena y factorización"
orden: 10
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\ln\left(\sec x + \tan x\right) = \sec x$, donde $\sec x + \tan x > 0$.

## Solución

1. Regla de la cadena para el logaritmo, con $u = \sec x + \tan x$:

   $$
   \frac{d}{dx}\ln u = \frac{u'}{u}
   $$

2. Derivada del argumento:

   $$
   u' = \sec x\tan x + \sec^2 x = \sec x\left(\tan x + \sec x\right)
   $$

3. Sustituimos; el factor $\sec x + \tan x$ se cancela:

   $$
   \frac{u'}{u} = \frac{\sec x\left(\sec x + \tan x\right)}{\sec x + \tan x} = \sec x
   $$

4. Este resultado da la antiderivada de $\sec x$ que se usa en integrales: $\int \sec x\,dx = \ln|\sec x + \tan x| + C$.

**Resultado final:** $\dfrac{d}{dx}\ln\left(\sec x + \tan x\right) = \sec x$
