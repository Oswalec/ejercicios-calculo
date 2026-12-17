---
titulo: "Dos parámetros: continuidad y un valor dado"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "intermedio"
metodo: "Sistema con la condición de continuidad y el dato adicional"
orden: 9
---

## Enunciado

Halla $a$ y $b$ si $f$ es continua en $x = 1$ y $f(3) = 10$:

$$
f(x) = \begin{cases} ax^2, & x < 1 \\ 4x + b, & x \ge 1 \end{cases}
$$

## Solución

1. **Dato adicional primero** (da una ecuación con una sola incógnita): como $3 \ge 1$, se usa el segundo tramo:

   $$
   f(3) = 4(3) + b = 12 + b = 10 \implies b = -2
   $$

2. **Condición de continuidad** en el punto de unión $a$:

   $$
   \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)
   $$

   Es decir, los dos tramos deben llegar a la misma altura.
3. **Cada lado en $x = 1$**:

   $$
   \lim_{x \to 1^-} ax^2 = a, \qquad f(1) = \lim_{x \to 1^+} (4x + b) = 4 - 2 = 2
   $$

4. **Igualamos**: $a = 2$.
5. **Comprobación**: con $a = 2$ y $b = -2$, ambos lados valen $2$ en $x = 1$, y $f(3) = 12 - 2 = 10$.

**Resultado final:** $a = 2$ y $b = -2$
