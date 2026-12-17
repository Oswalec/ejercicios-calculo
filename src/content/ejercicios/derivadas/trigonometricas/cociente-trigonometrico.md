---
titulo: "Cociente trigonométrico que se simplifica"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Regla del cociente e identidad pitagórica"
orden: 7
---

## Enunciado

Deriva y simplifica

$$
f(x) = \frac{\operatorname{sen} x}{1 + \cos x}
$$

## Solución

1. $f$ es un cociente. Regla del cociente:

   $$
   \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
   $$

   $$
   \begin{aligned}
   u &= \operatorname{sen} x & v &= 1 + \cos x \\
   u' &= \cos x & v' &= -\operatorname{sen} x
   \end{aligned}
   $$

2. Aplicamos la regla:

   $$
   f'(x) = \frac{\cos x(1 + \cos x) - \operatorname{sen} x\left(-\operatorname{sen} x\right)}{(1 + \cos x)^2}
   $$

3. Numerador, con la identidad pitagórica:

   $$
   \cos x + \cos^2 x + \operatorname{sen}^2 x = \cos x + 1
   $$

4. Simplificamos donde $1 + \cos x \neq 0$:

   $$
   f'(x) = \frac{1 + \cos x}{(1 + \cos x)^2} = \frac{1}{1 + \cos x}
   $$

**Resultado final:** $f'(x) = \dfrac{1}{1 + \cos x}$
