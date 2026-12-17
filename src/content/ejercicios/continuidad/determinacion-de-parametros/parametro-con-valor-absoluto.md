---
titulo: "Parámetro en una función con valor absoluto"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "basico"
metodo: "Igualación de límites laterales con el valor de la función"
orden: 5
---

## Enunciado

Halla $a$ para que sea continua en $\mathbb{R}$:

$$
f(x) = \begin{cases} |x - 1| + a, & x \le 3 \\ 2x - 1, & x > 3 \end{cases}
$$

## Solución

1. **Dónde revisar**: $|x - 1| + a$ es continua (el valor absoluto lo es) y $2x - 1$ también. Solo falta $x = 3$.
2. **Condición de continuidad** en el punto de unión $a$:

   $$
   \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)
   $$

   Es decir, los dos tramos deben llegar a la misma altura.
3. **Cada lado en $x = 3$**:

   $$
   f(3) = \lim_{x \to 3^-} \left(|x - 1| + a\right) = |3 - 1| + a = 2 + a, \qquad \lim_{x \to 3^+} (2x - 1) = 5
   $$

4. **Igualamos**: $2 + a = 5 \implies a = 3$.

**Resultado final:** $a = 3$
