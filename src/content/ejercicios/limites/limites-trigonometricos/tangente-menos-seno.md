---
titulo: "Límite de (tan x − sen x) / x³"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "avanzado"
metodo: "Factorización trigonométrica y límites fundamentales"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\tan x - \operatorname{sen} x}{x^3}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Factorizamos el numerador** sacando $\operatorname{sen} x$:

   $$
   \tan x - \operatorname{sen} x = \frac{\operatorname{sen} x}{\cos x} - \operatorname{sen} x = \frac{\operatorname{sen} x\,(1 - \cos x)}{\cos x}
   $$

3. **Repartimos** el $x^3$ en factores conocidos:

   $$
   \frac{\tan x - \operatorname{sen} x}{x^3} = \frac{\operatorname{sen} x}{x} \cdot \frac{1 - \cos x}{x^2} \cdot \frac{1}{\cos x}
   $$

4. **Límite de cada factor**:

   | Factor | Límite | Motivo |
   | --- | --- | --- |
   | $\frac{\operatorname{sen} x}{x}$ | $1$ | límite fundamental |
   | $\frac{1 - \cos x}{x^2}$ | $\frac{1}{2}$ | multiplicando por $1 + \cos x$ |
   | $\frac{1}{\cos x}$ | $1$ | continuidad |

5. **Producto**: $1 \cdot \frac{1}{2} \cdot 1 = \frac{1}{2}$.
6. **Cuidado**: separar como $\frac{\tan x}{x^3} - \frac{\operatorname{sen} x}{x^3}$ daría $\infty - \infty$; hay que factorizar primero.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\tan x - \operatorname{sen} x}{x^3} = \frac{1}{2}$
