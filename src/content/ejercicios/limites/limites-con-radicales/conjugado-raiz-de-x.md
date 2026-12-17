---
titulo: "Racionalización de la raíz de x"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "basico"
metodo: "Racionalización con el conjugado"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 9} \frac{\sqrt{x} - 3}{x - 9}
$$

## Solución

1. **Sustitución directa**: numerador $3 - 3 = 0$ y denominador $0$. Es $\frac{0}{0}$. (El dominio exige $x \ge 0$, que se cumple cerca de $9$.)
2. **Idea**: con una raíz cuadrada se multiplica por el **conjugado**, para usar $(a - b)(a + b) = a^2 - b^2$ y eliminar la raíz. Multiplicamos por $\sqrt{x} + 3$:

   $$
   \frac{\left(\sqrt{x} - 3\right)\left(\sqrt{x} + 3\right)}{(x - 9)\left(\sqrt{x} + 3\right)} = \frac{x - 9}{(x - 9)\left(\sqrt{x} + 3\right)}
   $$

3. **Simplificamos** para $x \neq 9$:

   $$
   \frac{1}{\sqrt{x} + 3}
   $$

4. **Sustituimos**:

   $$
   \frac{1}{3 + 3} = \frac{1}{6}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 9} \frac{\sqrt{x} - 3}{x - 9} = \frac{1}{6}$
