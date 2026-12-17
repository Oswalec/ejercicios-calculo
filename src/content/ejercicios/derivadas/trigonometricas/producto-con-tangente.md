---
titulo: "Producto de una potencia y una tangente"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Regla del producto"
orden: 6
---

## Enunciado

Deriva $f(x) = x^2\tan x$.

## Solución

1. $f$ es un producto. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos, con $(\tan x)' = \sec^2 x$:

   $$
   \begin{aligned}
   u &= x^2 & v &= \tan x \\
   u' &= 2x & v' &= \sec^2 x
   \end{aligned}
   $$

3. Aplicamos la regla: $f'(x) = 2x\tan x + x^2\sec^2 x$.

**Resultado final:** $f'(x) = 2x\tan x + x^2\sec^2 x$
