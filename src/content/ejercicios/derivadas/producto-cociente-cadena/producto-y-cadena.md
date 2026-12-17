---
titulo: "Producto combinado con la regla de la cadena"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla del producto y regla de la cadena"
orden: 4
---

## Enunciado

Deriva y factoriza:

$$
f(x) = x^2(3x + 1)^4
$$

## Solución

1. Es un producto, y el segundo factor es una composición. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos; para $v'$ usamos la regla de la cadena ($4(3x + 1)^3$ por la derivada interna $3$):

   $$
   \begin{aligned}
   u &= x^2 & v &= (3x + 1)^4 \\
   u' &= 2x & v' &= 12(3x + 1)^3
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = 2x(3x + 1)^4 + x^2 \cdot 12(3x + 1)^3
   $$

4. Factorizamos lo común, $2x(3x + 1)^3$:

   $$
   f'(x) = 2x(3x + 1)^3\left[(3x + 1) + 6x\right] = 2x(3x + 1)^3(9x + 1)
   $$

**Resultado final:** $f'(x) = 2x(3x + 1)^3(9x + 1)$
