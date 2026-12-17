---
titulo: "Simplificar con el ángulo doble antes de derivar"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Identidad del ángulo doble y regla de la cadena"
orden: 8
---

## Enunciado

Deriva $f(x) = \operatorname{sen}(2x)\cos(2x)$ usando primero una identidad.

## Solución

1. Identidad del ángulo doble, $\operatorname{sen}(2\theta) = 2\operatorname{sen}\theta\cos\theta$, con $\theta = 2x$:

   $$
   \operatorname{sen}(2x)\cos(2x) = \frac{1}{2}\operatorname{sen}(4x)
   $$

2. Derivamos con la cadena ($u = 4x$, $u' = 4$):

   $$
   f'(x) = \frac{1}{2}\cos(4x) \cdot 4 = 2\cos(4x)
   $$

3. Comprobación con la regla del producto, sin simplificar:

   $$
   2\cos(2x)\cos(2x) - 2\operatorname{sen}(2x)\operatorname{sen}(2x) = 2\left[\cos^2(2x) - \operatorname{sen}^2(2x)\right] = 2\cos(4x)
   $$

**Resultado final:** $f'(x) = 2\cos(4x)$
