---
titulo: "Sustitución algebraica con u = √(x + 4)"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "intermedio"
metodo: "Sustitución algebraica que elimina la raíz"
orden: 2
---

## Enunciado

Calcula $\displaystyle \int \frac{x}{\sqrt{x + 4}}\,dx$.

## Solución

1. Idea: llamamos $u$ a la raíz completa para eliminarla.
2. Cambio de variable ($u > 0$):

   $$
   u = \sqrt{x + 4} \qquad x = u^2 - 4 \qquad dx = 2u\,du
   $$

3. Sustituimos; la $u$ del denominador se cancela con la de $dx$:

   $$
   \int \frac{x}{\sqrt{x + 4}}\,dx = \int \frac{u^2 - 4}{u} \cdot 2u\,du = 2\int \left(u^2 - 4\right) du = \frac{2u^3}{3} - 8u + C
   $$

4. Regresamos a $x$: $\frac{2}{3}(x + 4)^{3/2} - 8\sqrt{x + 4} + C$.
5. Factorizamos $\sqrt{x + 4}$:

   $$
   \frac{2}{3}\sqrt{x + 4}\left[(x + 4) - 12\right] = \frac{2}{3}\sqrt{x + 4}\,(x - 8)
   $$

**Resultado final:** $\displaystyle \int \frac{x}{\sqrt{x + 4}}\,dx = \frac{2}{3}\sqrt{x + 4}\,(x - 8) + C$
