---
titulo: "Derivada de x por una raíz compuesta"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla del producto, regla de la cadena y denominador común"
orden: 9
---

## Enunciado

Deriva y simplifica $f(x) = x\sqrt{1 - x^2}$, para $-1 < x < 1$.

## Solución

1. Es un producto, y el segundo factor es una composición. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos; para $v'$ usamos la cadena ($\frac{1}{2\sqrt{1 - x^2}}$ por la derivada interna $-2x$):

   $$
   \begin{aligned}
   u &= x & v &= \sqrt{1 - x^2} \\
   u' &= 1 & v' &= \frac{-x}{\sqrt{1 - x^2}}
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = \sqrt{1 - x^2} - \frac{x^2}{\sqrt{1 - x^2}}
   $$

4. Denominador común $\sqrt{1 - x^2}$ (el primer término se multiplica por $\frac{\sqrt{1 - x^2}}{\sqrt{1 - x^2}}$):

   $$
   f'(x) = \frac{\left(1 - x^2\right) - x^2}{\sqrt{1 - x^2}} = \frac{1 - 2x^2}{\sqrt{1 - x^2}}
   $$

**Resultado final:** $f'(x) = \dfrac{1 - 2x^2}{\sqrt{1 - x^2}}$
