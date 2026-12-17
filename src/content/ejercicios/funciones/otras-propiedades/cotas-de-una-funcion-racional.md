---
titulo: "Cotas superior e inferior de una función racional"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "intermedio"
metodo: "Desigualdad x² + 1 ≥ 2|x|"
orden: 6
---

## Enunciado

Demuestra que $f(x) = \dfrac{3x}{x^2 + 1}$ está acotada y halla sus valores máximo y mínimo.

## Solución

1. **Desigualdad auxiliar**: todo cuadrado es no negativo, así que

   $$
   (|x| - 1)^2 \ge 0 \implies x^2 - 2|x| + 1 \ge 0 \implies x^2 + 1 \ge 2|x|
   $$

2. **Acotamos $|f(x)|$** para $x \neq 0$, usando el paso 1 en el denominador:

   $$
   |f(x)| = \frac{3|x|}{x^2 + 1} \le \frac{3|x|}{2|x|} = \frac{3}{2}
   $$

   Para $x = 0$, $f(0) = 0$, que también cumple la cota.
3. **Conclusión**: $-\frac{3}{2} \le f(x) \le \frac{3}{2}$ para todo $x$, así que $f$ está acotada.
4. **Máximo y mínimo**: la igualdad del paso 1 ocurre cuando $|x| = 1$:

   $$
   f(1) = \frac{3}{2}, \qquad f(-1) = -\frac{3}{2}
   $$

**Resultado final:** $-\dfrac{3}{2} \le f(x) \le \dfrac{3}{2}$; máximo $\dfrac{3}{2}$ en $x = 1$ y mínimo $-\dfrac{3}{2}$ en $x = -1$.
