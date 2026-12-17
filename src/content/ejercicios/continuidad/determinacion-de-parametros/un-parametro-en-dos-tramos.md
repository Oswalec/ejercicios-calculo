---
titulo: "Un parámetro para empalmar dos tramos"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "basico"
metodo: "Igualación de límites laterales con el valor de la función"
orden: 2
---

## Enunciado

Halla $a$ para que sea continua en $\mathbb{R}$:

$$
f(x) = \begin{cases} ax + 1, & x < 2 \\ x^2 - a, & x \ge 2 \end{cases}
$$

## Solución

1. **Dónde revisar**: cada tramo es un polinomio, continuo para $x \neq 2$. Solo hay que imponer la continuidad en $x = 2$.
2. **Condición de continuidad** en el punto de unión $a$:

   $$
   \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)
   $$

   Es decir, los dos tramos deben llegar a la misma altura.
3. **Cada lado en $x = 2$**:

   $$
   \lim_{x \to 2^-} (ax + 1) = 2a + 1, \qquad f(2) = \lim_{x \to 2^+} \left(x^2 - a\right) = 4 - a
   $$

4. **Igualamos**:

   $$
   2a + 1 = 4 - a \implies 3a = 3 \implies a = 1
   $$

5. **Comprobación**: con $a = 1$, ambos lados valen $3$.

**Resultado final:** $a = 1$
