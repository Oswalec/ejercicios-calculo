---
titulo: "Regla del producto"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "basico"
metodo: "Regla del producto"
orden: 1
---

## Enunciado

Deriva la siguiente función:

$$
f(x) = (x^2 + 1)(3x - 2)
$$

## Solución

1. $f$ es el producto de dos funciones. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos los factores y los derivamos:

   $$
   \begin{aligned}
   u &= x^2 + 1 & v &= 3x - 2 \\
   u' &= 2x & v' &= 3
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = 2x(3x - 2) + \left(x^2 + 1\right) \cdot 3
   $$

4. Desarrollamos y agrupamos:

   $$
   f'(x) = 6x^2 - 4x + 3x^2 + 3 = 9x^2 - 4x + 3
   $$

**Resultado final:** $f'(x) = 9x^2 - 4x + 3$
