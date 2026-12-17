---
titulo: "Indeterminación 0/0 por racionalización"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "intermedio"
metodo: "Racionalización con el conjugado"
orden: 1
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{\sqrt{4} - 2}{0} = \frac{0}{0}$, una indeterminación.
2. **Idea**: con una raíz cuadrada se multiplica por el **conjugado**, para usar $(a - b)(a + b) = a^2 - b^2$ y eliminar la raíz. El conjugado de $\sqrt{x + 4} - 2$ es $\sqrt{x + 4} + 2$:

   $$
   \frac{\sqrt{x + 4} - 2}{x} \cdot \frac{\sqrt{x + 4} + 2}{\sqrt{x + 4} + 2} = \frac{(x + 4) - 4}{x\left(\sqrt{x + 4} + 2\right)} = \frac{x}{x\left(\sqrt{x + 4} + 2\right)}
   $$

3. **Simplificamos** $x$ (porque $x \neq 0$):

   $$
   \frac{1}{\sqrt{x + 4} + 2}
   $$

4. **Sustituimos** en la expresión, que ya es continua en $0$:

   $$
   \frac{1}{\sqrt{4} + 2} = \frac{1}{4}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x} = \frac{1}{4}$
