---
titulo: "Cambio de variable cuando x tiende a π"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "intermedio"
metodo: "Cambio de variable e identidad de reducción"
orden: 7
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \pi} \frac{\operatorname{sen} x}{x - \pi}
$$

## Solución

1. **Sustitución directa**: $\frac{\operatorname{sen}\pi}{0} = \frac{0}{0}$.
2. **Problema**: el límite fundamental exige que el argumento tienda a $0$, y aquí $x \to \pi$. Hacemos el cambio

   $$
   t = x - \pi \implies x = t + \pi, \qquad x \to \pi \implies t \to 0
   $$

3. **Seno de una suma** ($\cos\pi = -1$, $\operatorname{sen}\pi = 0$):

   $$
   \operatorname{sen}(t + \pi) = \operatorname{sen} t\cos\pi + \cos t\operatorname{sen}\pi = -\operatorname{sen} t
   $$

4. **El límite se transforma**:

   $$
   \lim_{t \to 0} \frac{-\operatorname{sen} t}{t} = -1
   $$

**Resultado final:** $\displaystyle \lim_{x \to \pi} \frac{\operatorname{sen} x}{x - \pi} = -1$
