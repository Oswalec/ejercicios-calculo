---
titulo: "Regla del cociente"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla del cociente"
orden: 2
---

## Enunciado

Deriva la siguiente función:

$$
f(x) = \frac{2x + 1}{x - 3}
$$

## Solución

1. $f$ es un cociente. Regla del cociente:

   $$
   \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
   $$

2. Identificamos numerador y denominador y los derivamos:

   $$
   \begin{aligned}
   u &= 2x + 1 & v &= x - 3 \\
   u' &= 2 & v' &= 1
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = \frac{2(x - 3) - (2x + 1) \cdot 1}{(x - 3)^2}
   $$

4. Simplificamos el numerador: $2x - 6 - 2x - 1 = -7$.
5. Resultado: $f'(x) = \frac{-7}{(x - 3)^2}$, válida para $x \neq 3$.

**Resultado final:** $f'(x) = \dfrac{-7}{(x - 3)^2}$
