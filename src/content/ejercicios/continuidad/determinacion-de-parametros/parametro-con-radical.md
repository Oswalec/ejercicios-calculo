---
titulo: "Valor en el punto para eliminar una discontinuidad con radical"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "intermedio"
metodo: "Racionalización y definición f(a) = límite"
orden: 4
---

## Enunciado

Halla $k$ para que sea continua en $x = 3$:

$$
f(x) = \begin{cases} \dfrac{\sqrt{x + 1} - 2}{x - 3}, & x \neq 3 \\ k, & x = 3 \end{cases}
$$

## Solución

1. **Condición**: para que $f$ sea continua en el punto, el valor asignado debe ser igual al límite:

   $$
   k = f(a) = \lim_{x \to a} f(x)
   $$
2. **El límite es $\frac{0}{0}$**: racionalizamos con el conjugado $\sqrt{x + 1} + 2$:

   $$
   \frac{\sqrt{x + 1} - 2}{x - 3} \cdot \frac{\sqrt{x + 1} + 2}{\sqrt{x + 1} + 2} = \frac{x - 3}{(x - 3)\left(\sqrt{x + 1} + 2\right)}
   $$

3. **Simplificamos** y sustituimos:

   $$
   \lim_{x \to 3} \frac{1}{\sqrt{x + 1} + 2} = \frac{1}{2 + 2} = \frac{1}{4}
   $$

4. **Respuesta**: $k = \frac{1}{4}$.

**Resultado final:** $k = \dfrac{1}{4}$
