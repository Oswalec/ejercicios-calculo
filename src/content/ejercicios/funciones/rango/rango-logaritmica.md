---
titulo: "Rango de una función logarítmica"
tema: "funciones"
seccion: "rango"
dificultad: "intermedio"
metodo: "Monotonía del logaritmo"
orden: 8
---

## Enunciado

Halla el rango de

$$
f(x) = \ln\left(x^2 + 1\right)
$$

## Solución

1. **Dominio**: $x^2 + 1 > 0$ para todo $x$, así que $\operatorname{Dom} f = \mathbb{R}$.
2. **Rango del argumento**: $x^2 + 1 \ge 1$, y toma todos los valores de $[1, \infty)$.
3. **Aplicamos el logaritmo**, que es creciente:

   $$
   x^2 + 1 \ge 1 \implies \ln\left(x^2 + 1\right) \ge \ln 1 = 0
   $$

4. **Todo $y \ge 0$ se alcanza**: $x^2 + 1 = e^{y}$ tiene solución $x = \sqrt{e^{y} - 1}$, porque $e^{y} \ge 1$.

**Resultado final:** $\operatorname{Ran} f = [0, \infty)$
