---
titulo: "Radicales en el numerador y en el denominador"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "intermedio"
metodo: "Doble racionalización con conjugados"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 1} \frac{\sqrt{x + 3} - 2}{\sqrt{x} - 1}
$$

## Solución

1. **Sustitución directa**: numerador $\sqrt{4} - 2 = 0$ y denominador $1 - 1 = 0$. Es $\frac{0}{0}$, con raíces arriba y abajo.
2. **Racionalizamos el numerador** (conjugado $\sqrt{x + 3} + 2$):

   $$
   \sqrt{x + 3} - 2 = \frac{(x + 3) - 4}{\sqrt{x + 3} + 2} = \frac{x - 1}{\sqrt{x + 3} + 2}
   $$

3. **Racionalizamos el denominador** (conjugado $\sqrt{x} + 1$):

   $$
   \sqrt{x} - 1 = \frac{x - 1}{\sqrt{x} + 1}
   $$

4. **Dividimos**; el factor $x - 1$ se cancela para $x \neq 1$:

   $$
   \frac{x - 1}{\sqrt{x + 3} + 2} \cdot \frac{\sqrt{x} + 1}{x - 1} = \frac{\sqrt{x} + 1}{\sqrt{x + 3} + 2}
   $$

5. **Sustituimos**:

   $$
   \frac{1 + 1}{2 + 2} = \frac{1}{2}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 1} \frac{\sqrt{x + 3} - 2}{\sqrt{x} - 1} = \frac{1}{2}$
