---
titulo: "Raíz cúbica de 1 + x cerca de cero"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "intermedio"
metodo: "Racionalización con la identidad de diferencia de cubos"
orden: 6
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\sqrt[3]{1 + x} - 1}{x}
$$

## Solución

1. **Sustitución directa**: numerador $1 - 1 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Diferencia de cubos** con $a = \sqrt[3]{1 + x}$ y $b = 1$, de modo que $a^3 - 1 = x$:

   $$
   a^3 - 1 = (a - 1)\left(a^2 + a + 1\right)
   $$

3. **Reescribimos** el denominador $x$ con esa factorización:

   $$
   x = \left(\sqrt[3]{1 + x} - 1\right)\left(\sqrt[3]{(1 + x)^2} + \sqrt[3]{1 + x} + 1\right)
   $$

4. **Simplificamos** para $x \neq 0$:

   $$
   \frac{\sqrt[3]{1 + x} - 1}{x} = \frac{1}{\sqrt[3]{(1 + x)^2} + \sqrt[3]{1 + x} + 1}
   $$

5. **Sustituimos**:

   $$
   \frac{1}{1 + 1 + 1} = \frac{1}{3}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\sqrt[3]{1 + x} - 1}{x} = \frac{1}{3}$
