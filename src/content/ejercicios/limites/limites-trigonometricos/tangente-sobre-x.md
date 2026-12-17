---
titulo: "Límite fundamental de tan x / x"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "basico"
metodo: "Límite fundamental sen x / x"
orden: 2
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\tan x}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Pasamos a seno y coseno**:

   $$
   \frac{\tan x}{x} = \frac{\operatorname{sen} x}{x\cos x} = \frac{\operatorname{sen} x}{x} \cdot \frac{1}{\cos x}
   $$

3. **Límite de cada factor**:

   $$
   \lim_{x \to 0} \frac{\operatorname{sen} x}{x} = 1, \qquad \lim_{x \to 0} \frac{1}{\cos x} = \frac{1}{\cos 0} = 1
   $$

4. **Producto de límites**: $1 \cdot 1 = 1$. Este resultado se usa como otro límite notable.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\tan x}{x} = 1$
