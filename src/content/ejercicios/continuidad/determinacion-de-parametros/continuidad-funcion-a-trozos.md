---
titulo: "Continuidad de una función a trozos"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "intermedio"
metodo: "Igualación de límites laterales y valor de la función"
orden: 1
---

## Enunciado

Halla el valor de $k$ para que la siguiente función sea continua en $x = 1$:

$$
f(x) = \begin{cases} x^2 + k, & x < 1 \\ 2x + 3, & x \ge 1 \end{cases}
$$

## Solución

1. **Condición de continuidad** en el punto de unión $a$:

   $$
   \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)
   $$

   Es decir, los dos tramos deben llegar a la misma altura.
2. **Valor en el punto**: como $1 \ge 1$, se usa el segundo trozo: $f(1) = 2(1) + 3 = 5$.
3. **Límites laterales**:

   | Lado | Trozo | Límite |
   | --- | --- | --- |
   | derecha | $2x + 3$ | $5$ |
   | izquierda | $x^2 + k$ | $1 + k$ |

4. **Igualamos**: $1 + k = 5 \implies k = 4$.
5. **Comprobación**: con $k = 4$, el primer trozo en $x = 1$ vale $1 + 4 = 5$.

**Resultado final:** $k = 4$
