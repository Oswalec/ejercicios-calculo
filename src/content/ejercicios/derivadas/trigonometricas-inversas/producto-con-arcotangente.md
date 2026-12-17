---
titulo: "Producto con una función trigonométrica inversa"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "intermedio"
metodo: "Regla del producto"
orden: 9
---

## Enunciado

Deriva $f(x) = x\arctan x$.

## Solución

1. $f$ es un producto. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos, con $(\arctan x)' = \frac{1}{1 + x^2}$:

   $$
   \begin{aligned}
   u &= x & v &= \arctan x \\
   u' &= 1 & v' &= \frac{1}{1 + x^2}
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = 1 \cdot \arctan x + x \cdot \frac{1}{1 + x^2} = \arctan x + \frac{x}{1 + x^2}
   $$

**Resultado final:** $f'(x) = \arctan x + \dfrac{x}{1 + x^2}$
