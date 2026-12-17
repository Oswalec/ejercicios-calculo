---
titulo: "Tangente entre seno con argumentos distintos"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "intermedio"
metodo: "Límites fundamentales con ajuste de argumentos"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\tan(3x)}{\operatorname{sen}(2x)}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Límites notables** que usaremos (cada función dividida entre **su propio** argumento):

   $$
   \lim_{u \to 0} \frac{\tan u}{u} = 1, \qquad \lim_{u \to 0} \frac{\operatorname{sen} u}{u} = 1
   $$

3. **Reescribimos** para $x \neq 0$, multiplicando y dividiendo por $3x$ y por $2x$:

   $$
   \frac{\tan(3x)}{\operatorname{sen}(2x)} = \frac{\tan(3x)}{3x} \cdot \frac{2x}{\operatorname{sen}(2x)} \cdot \frac{3x}{2x}
   $$

4. **Límite de cada factor**:

   | Factor | Límite |
   | --- | --- |
   | $\frac{\tan(3x)}{3x}$ | $1$ |
   | $\frac{2x}{\operatorname{sen}(2x)}$ | $1$ |
   | $\frac{3x}{2x}$ | $\frac{3}{2}$ |

5. **Producto**: $1 \cdot 1 \cdot \frac{3}{2} = \frac{3}{2}$. Atajo: cerca de $0$ se comporta como $\frac{3x}{2x}$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\tan(3x)}{\operatorname{sen}(2x)} = \frac{3}{2}$
