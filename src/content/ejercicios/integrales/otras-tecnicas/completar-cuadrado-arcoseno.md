---
titulo: "Completar el cuadrado bajo una raíz para obtener un arcoseno"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "intermedio"
metodo: "Completación de cuadrados y fórmula del arcoseno"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{\sqrt{3 + 2x - x^2}}$, para $-1 < x < 3$.

## Solución

1. Completamos el cuadrado en el radicando (sacamos el signo menos de $-x^2$):

   $$
   3 + 2x - x^2 = 3 - \left(x^2 - 2x\right) = 3 - \left[(x - 1)^2 - 1\right] = 4 - (x - 1)^2
   $$

2. Fórmula a la que queremos llegar:

   $$
   \int \frac{du}{\sqrt{a^2 - u^2}} = \operatorname{arcsen}\frac{u}{a} + C
   $$

3. Con $u = x - 1$ ($du = dx$) y $a = 2$:

   $$
   \int \frac{dx}{\sqrt{4 - (x - 1)^2}} = \operatorname{arcsen}\frac{x - 1}{2} + C
   $$

4. Dominio: el radicando es positivo exactamente cuando $(x - 1)^2 < 4$, es decir, $|x - 1| < 2$, o sea $-1 < x < 3$.

**Resultado final:** $\displaystyle \int \frac{dx}{\sqrt{3 + 2x - x^2}} = \operatorname{arcsen}\frac{x - 1}{2} + C$
