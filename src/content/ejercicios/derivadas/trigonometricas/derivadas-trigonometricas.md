---
titulo: "Derivada de un producto de funciones trigonométricas"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Regla del producto e identidad del ángulo doble"
orden: 1
---

## Enunciado

Deriva la siguiente función:

$$
f(x) = \operatorname{sen} x \cos x
$$

## Solución

1. $f$ es un producto. Regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

2. Identificamos y derivamos, con $(\operatorname{sen} x)' = \cos x$ y $(\cos x)' = -\operatorname{sen} x$:

   $$
   \begin{aligned}
   u &= \operatorname{sen} x & v &= \cos x \\
   u' &= \cos x & v' &= -\operatorname{sen} x
   \end{aligned}
   $$

3. Aplicamos la regla:

   $$
   f'(x) = \cos x \cdot \cos x + \operatorname{sen} x \cdot \left(-\operatorname{sen} x\right) = \cos^2 x - \operatorname{sen}^2 x
   $$

4. Identidad del ángulo doble: $\cos^2 x - \operatorname{sen}^2 x = \cos(2x)$.

**Resultado final:** $f'(x) = \cos^2 x - \operatorname{sen}^2 x = \cos(2x)$
