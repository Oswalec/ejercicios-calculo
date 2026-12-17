---
titulo: "Dominio y rango de la inversa de una función radical"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "intermedio"
metodo: "Intercambio de dominio y rango"
orden: 8
---

## Enunciado

Sea $f(x) = \sqrt{x - 1} + 2$. Halla $f^{-1}$ con su dominio y su rango.

## Solución

1. **Dominio, rango e inyectividad de $f$**: $\operatorname{Dom} f = [1, \infty)$. Como $\sqrt{x - 1}$ toma todos los valores $\ge 0$, $\operatorname{Ran} f = [2, \infty)$. Además $f$ es creciente, así que es inyectiva.
2. **Despejamos** (con $y \ge 2$):

   $$
   y - 2 = \sqrt{x - 1} \implies (y - 2)^2 = x - 1 \implies x = (y - 2)^2 + 1
   $$

3. **Intercambiamos** variables: $f^{-1}(x) = (x - 2)^2 + 1$.
4. **Dominio y rango de la inversa**: se intercambian con los de $f$.

   | | $f$ | $f^{-1}$ |
   | --- | --- | --- |
   | Dominio | $[1, \infty)$ | $[2, \infty)$ |
   | Rango | $[2, \infty)$ | $[1, \infty)$ |

5. **Cuidado**: la fórmula $(x - 2)^2 + 1$ tiene sentido en todo $\mathbb{R}$, pero como inversa de $f$ solo vale en $[2, \infty)$. Sin esa restricción no sería inyectiva.

**Resultado final:** $f^{-1}(x) = (x - 2)^2 + 1$, con dominio $[2, \infty)$ y rango $[1, \infty)$.
