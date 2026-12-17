---
titulo: "Derivadas sucesivas de x⁵"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "basico"
metodo: "Derivación sucesiva y regla de la potencia"
orden: 1
---

## Enunciado

Halla todas las derivadas de $f(x) = x^5$ y determina $f^{(n)}(x)$ para todo $n \ge 1$.

## Solución

1. **Regla de la potencia**, aplicada una y otra vez: cada derivada baja el exponente en $1$ y lo multiplica como coeficiente.
2. **Tabla de derivadas**:

   | $n$ | $f^{(n)}(x)$ |
   | --- | --- |
   | $1$ | $5x^4$ |
   | $2$ | $20x^3$ |
   | $3$ | $60x^2$ |
   | $4$ | $120x$ |
   | $5$ | $120$ |
   | $6$ | $0$ |

3. **Patrón**: para $1 \le n \le 5$,

   $$
   f^{(n)}(x) = \frac{5!}{(5 - n)!}\,x^{5 - n}
   $$

   Por ejemplo, con $n = 3$: $\frac{120}{2}x^2 = 60x^2$.
4. **A partir de $n = 6$**: la derivada de una constante es $0$, así que todas las siguientes son $0$.

**Resultado final:** $f^{(n)}(x) = \dfrac{5!}{(5 - n)!}\,x^{5 - n}$ para $1 \le n \le 5$, y $f^{(n)}(x) = 0$ para $n \ge 6$.
