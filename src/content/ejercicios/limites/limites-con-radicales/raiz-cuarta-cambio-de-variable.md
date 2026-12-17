---
titulo: "Raíz cuarta mediante cambio de variable"
tema: "limites"
seccion: "limites-con-radicales"
dificultad: "avanzado"
metodo: "Cambio de variable para eliminar el radical"
orden: 7
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 1} \frac{\sqrt[4]{x} - 1}{x - 1}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Cambio de variable** para eliminar la raíz cuarta:

   $$
   t = \sqrt[4]{x} \implies x = t^4, \qquad x \to 1 \implies t \to 1
   $$

3. **El límite se transforma**:

   $$
   \lim_{t \to 1} \frac{t - 1}{t^4 - 1}
   $$

4. **Factorizamos** con dos diferencias de cuadrados:

   $$
   t^4 - 1 = \left(t^2 - 1\right)\left(t^2 + 1\right) = (t - 1)(t + 1)\left(t^2 + 1\right)
   $$

5. **Simplificamos** y sustituimos $t = 1$:

   $$
   \lim_{t \to 1} \frac{1}{(t + 1)\left(t^2 + 1\right)} = \frac{1}{2 \cdot 2} = \frac{1}{4}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 1} \frac{\sqrt[4]{x} - 1}{x - 1} = \frac{1}{4}$
