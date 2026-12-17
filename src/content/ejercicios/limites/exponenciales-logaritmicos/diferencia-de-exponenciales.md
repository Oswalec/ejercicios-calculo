---
titulo: "Diferencia de dos exponenciales"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "intermedio"
metodo: "Separación en límites fundamentales exponenciales"
orden: 4
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{e^{2x} - e^{x}}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{1 - 1}{0} = \frac{0}{0}$.
2. **Truco**: sumamos y restamos $1$ para formar dos límites fundamentales:

   $$
   e^{2x} - e^{x} = \left(e^{2x} - 1\right) - \left(e^{x} - 1\right)
   $$

3. **Separamos** y ajustamos el primero:

   $$
   \frac{e^{2x} - e^{x}}{x} = 2 \cdot \frac{e^{2x} - 1}{2x} - \frac{e^{x} - 1}{x}
   $$

4. **Límite fundamental** $\lim_{u \to 0} \frac{e^{u} - 1}{u} = 1$ (con $u = 2x$ y con $u = x$). Ambos límites existen, así que el de la diferencia es la diferencia de los límites:

   $$
   2 \cdot 1 - 1 = 1
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{e^{2x} - e^{x}}{x} = 1$
