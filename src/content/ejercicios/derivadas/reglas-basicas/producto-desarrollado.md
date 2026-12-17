---
titulo: "Derivar un producto desarrollándolo primero"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "basico"
metodo: "Desarrollo algebraico y reglas de suma y potencia"
orden: 6
---

## Enunciado

Deriva $f(x) = (2x - 1)(x^2 + 3)$ desarrollando primero el producto.

## Solución

1. Desarrollamos el producto (propiedad distributiva) y ordenamos:

   $$
   f(x) = (2x - 1)\left(x^2 + 3\right) = 2x^3 + 6x - x^2 - 3 = 2x^3 - x^2 + 6x - 3
   $$

2. Derivamos término a término con la regla de la potencia:

   $$
   f'(x) = 6x^2 - 2x + 6 + 0
   $$

3. Cuidado: la derivada de un producto **no** es el producto de las derivadas. Aquí $(2x - 1)' \cdot \left(x^2 + 3\right)' = 2 \cdot 2x = 4x$, que es incorrecto.
4. Para derivar sin desarrollar se usa la regla del producto (sección 4.4), que da el mismo resultado: $2\left(x^2 + 3\right) + (2x - 1)2x = 6x^2 - 2x + 6$.

**Resultado final:** $f'(x) = 6x^2 - 2x + 6$
