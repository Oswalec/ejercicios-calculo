---
titulo: "Rango de una función lineal con dominio restringido"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Monotonía de la función lineal"
orden: 1
---

## Enunciado

Halla el rango de $f(x) = 3x - 2$ con dominio $[-1, 4]$.

## Solución

1. **Idea**: la pendiente es $3 > 0$, así que $f$ es creciente. El menor valor está en el extremo izquierdo del dominio y el mayor en el derecho.
2. **Partimos del dominio** y construimos $f(x)$ paso a paso:

   $$
   -1 \le x \le 4 \implies -3 \le 3x \le 12 \implies -5 \le 3x - 2 \le 10
   $$

3. **Valores en los extremos**: $f(-1) = -3 - 2 = -5$ y $f(4) = 12 - 2 = 10$.
4. **Todo valor intermedio se alcanza**: despejando $y = 3x - 2$,

   $$
   x = \frac{y + 2}{3}
   $$

   Si $-5 \le y \le 10$, entonces $-3 \le y + 2 \le 12$ y ese $x$ está en $[-1, 4]$.

**Resultado final:** $\operatorname{Ran} f = [-5, 10]$
