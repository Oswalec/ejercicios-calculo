---
titulo: "Rango de una cuadrática que abre hacia arriba"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Completación de cuadrados"
orden: 2
---

## Enunciado

Halla el rango de

$$
f(x) = x^2 - 6x + 11
$$

## Solución

1. **Completamos cuadrados**: sumamos y restamos el cuadrado de la mitad de $-6$, que es $9$:

   $$
   x^2 - 6x + 11 = \left(x^2 - 6x + 9\right) + 2 = (x - 3)^2 + 2
   $$

2. **Acotamos**: para todo $x$ real, $(x - 3)^2 \ge 0$, así que

   $$
   f(x) = (x - 3)^2 + 2 \ge 2
   $$

3. **El mínimo se alcanza** en $x = 3$: $f(3) = 2$. Es el vértice $(3, 2)$.
4. **Todo $y \ge 2$ se alcanza**: $(x - 3)^2 = y - 2$ tiene solución $x = 3 + \sqrt{y - 2}$.

**Resultado final:** $\operatorname{Ran} f = [2, \infty)$
