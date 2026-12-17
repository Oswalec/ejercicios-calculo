---
titulo: "Raíz cúbica con diferencia de cubos"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "intermedio"
metodo: "Racionalización con la identidad de diferencia de cubos"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 8} \frac{\sqrt[3]{x} - 2}{x - 8}
$$

## Solución

1. **Sustitución directa**: numerador $2 - 2 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Idea**: con raíz cúbica el conjugado no basta; se usa la **diferencia de cubos**

   $$
   a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)
   $$

3. **Aplicamos** con $a = \sqrt[3]{x}$ y $b = 2$, de modo que $a^3 - b^3 = x - 8$:

   $$
   x - 8 = \left(\sqrt[3]{x} - 2\right)\left(\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4\right)
   $$

4. **Simplificamos** para $x \neq 8$:

   $$
   \frac{\sqrt[3]{x} - 2}{x - 8} = \frac{1}{\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4}
   $$

5. **Sustituimos**, con $\sqrt[3]{64} = 4$ y $\sqrt[3]{8} = 2$:

   $$
   \frac{1}{4 + 4 + 4} = \frac{1}{12}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 8} \frac{\sqrt[3]{x} - 2}{x - 8} = \frac{1}{12}$
