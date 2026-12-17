---
titulo: "Límite con la identidad del ángulo doble"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "intermedio"
metodo: "Identidad del ángulo doble"
orden: 6
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{1 - \cos(2x)}{x \operatorname{sen} x}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Identidad del ángulo doble**:

   $$
   \cos(2x) = 1 - 2\operatorname{sen}^2 x \implies 1 - \cos(2x) = 2\operatorname{sen}^2 x
   $$

3. **Sustituimos** y simplificamos un $\operatorname{sen} x$ (no es cero cerca de $0$ con $x \neq 0$):

   $$
   \frac{2\operatorname{sen}^2 x}{x\operatorname{sen} x} = \frac{2\operatorname{sen} x}{x}
   $$

4. **Límite fundamental**:

   $$
   \lim_{x \to 0} \frac{2\operatorname{sen} x}{x} = 2 \cdot 1 = 2
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{1 - \cos(2x)}{x \operatorname{sen} x} = 2$
