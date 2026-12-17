---
titulo: "Existencia del límite en una función definida por racionales e irracionales"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "avanzado"
metodo: "Teorema del encaje y criterio de sucesiones"
orden: 6
---

## Enunciado

Sea

$$
f(x) = \begin{cases} x^2, & x \in \mathbb{Q} \\ 0, & x \notin \mathbb{Q} \end{cases}
$$

Demuestra que $\displaystyle \lim_{x \to 0} f(x)$ existe y que $\displaystyle \lim_{x \to 1} f(x)$ no existe.

## Solución

1. **En $x = 0$ (encaje)**: $f(x)$ vale $x^2$ o $0$, así que para todo $x$

   $$
   0 \le f(x) \le x^2
   $$

   Como $\lim_{x \to 0} 0 = \lim_{x \to 0} x^2 = 0$, el teorema del encaje da $\lim_{x \to 0} f(x) = 0$.
2. **En $x = 1$ (criterio de sucesiones)**: si el límite existiera, **toda** sucesión $x_n \to 1$ con $x_n \neq 1$ daría el mismo valor de $\lim f(x_n)$. Basta encontrar dos sucesiones con resultados distintos.
3. **Dos sucesiones**:

   | Sucesión | ¿Racional? | $f(x_n)$ | Límite |
   | --- | --- | --- | --- |
   | $q_n = 1 + \frac{1}{n}$ | sí | $q_n^2$ | $1$ |
   | $r_n = 1 + \frac{\sqrt{2}}{n}$ | no | $0$ | $0$ |

4. **Conclusión**: se obtienen $1$ y $0$, distintos, así que $\lim_{x \to 1} f(x)$ no existe. En $0$ sí existe porque allí las dos fórmulas valen lo mismo.

**Resultado final:** $\displaystyle \lim_{x \to 0} f(x) = 0$; $\displaystyle \lim_{x \to 1} f(x)$ no existe.
