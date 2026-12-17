---
titulo: "Límite de (1 − cos x) / x²"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "intermedio"
metodo: "Conjugado trigonométrico e identidad pitagórica"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Multiplicamos por el «conjugado»** $1 + \cos x$ (positivo cerca de $0$) y usamos $1 - \cos^2 x = \operatorname{sen}^2 x$:

   $$
   \frac{1 - \cos x}{x^2} \cdot \frac{1 + \cos x}{1 + \cos x} = \frac{\operatorname{sen}^2 x}{x^2(1 + \cos x)}
   $$

3. **Separamos** en factores conocidos:

   $$
   \left(\frac{\operatorname{sen} x}{x}\right)^2 \cdot \frac{1}{1 + \cos x}
   $$

4. **Pasamos al límite**:

   $$
   1^2 \cdot \frac{1}{1 + 1} = \frac{1}{2}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}$
