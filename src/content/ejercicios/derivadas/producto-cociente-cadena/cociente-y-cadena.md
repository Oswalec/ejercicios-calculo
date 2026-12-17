---
titulo: "Cociente combinado con la regla de la cadena"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla del cociente y regla de la cadena"
orden: 5
---

## Enunciado

Deriva y simplifica:

$$
f(x) = \frac{(x - 1)^2}{x + 1}
$$

## Solución

1. Es un cociente cuyo numerador es una composición. Regla del cociente:

   $$
   \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
   $$

2. Identificamos y derivamos; para $u'$ usamos la cadena:

   $$
   \begin{aligned}
   u &= (x - 1)^2 & v &= x + 1 \\
   u' &= 2(x - 1) & v' &= 1
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = \frac{2(x - 1)(x + 1) - (x - 1)^2}{(x + 1)^2}
   $$

4. Factorizamos $(x - 1)$ en el numerador:

   $$
   (x - 1)\left[2(x + 1) - (x - 1)\right] = (x - 1)(x + 3)
   $$

5. Resultado: $f'(x) = \frac{(x - 1)(x + 3)}{(x + 1)^2}$.

**Resultado final:** $f'(x) = \dfrac{(x - 1)(x + 3)}{(x + 1)^2}$
