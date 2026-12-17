---
titulo: "Límite de (1 − cos x) / x"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "basico"
metodo: "Conjugado trigonométrico e identidad pitagórica"
orden: 4
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{1 - \cos x}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Multiplicamos por** $1 + \cos x$ y usamos $1 - \cos^2 x = \operatorname{sen}^2 x$:

   $$
   \frac{1 - \cos x}{x} = \frac{\operatorname{sen}^2 x}{x(1 + \cos x)}
   $$

3. **Separamos**:

   $$
   \frac{\operatorname{sen} x}{x} \cdot \frac{\operatorname{sen} x}{1 + \cos x}
   $$

4. **Límite de cada factor**: el primero tiende a $1$; el segundo es continuo en $0$ y vale $\frac{0}{2} = 0$.
5. **Producto**: $1 \cdot 0 = 0$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x} = 0$
