---
titulo: "Rango de una función racional por despeje"
tema: "funciones"
seccion: "rango"
dificultad: "intermedio"
metodo: "Despeje de x en función de y"
orden: 4
---

## Enunciado

Halla el rango de

$$
f(x) = \frac{2x + 1}{x - 3}
$$

## Solución

1. **Método del despeje**: un valor $y$ está en el rango si la ecuación $y = \frac{2x + 1}{x - 3}$ tiene solución con $x \neq 3$.
2. **Quitamos el denominador**:

   $$
   y(x - 3) = 2x + 1 \implies yx - 3y = 2x + 1
   $$

3. **Agrupamos** los términos con $x$ y despejamos:

   $$
   x(y - 2) = 3y + 1 \implies x = \frac{3y + 1}{y - 2}, \qquad y \neq 2
   $$

4. **Ese $x$ es válido** (distinto de $3$): si fuera $\frac{3y + 1}{y - 2} = 3$, tendríamos $3y + 1 = 3y - 6$, es decir, $1 = -6$, imposible.
5. **Caso $y = 2$**: la ecuación del paso 3 queda $0 \cdot x = 7$, sin solución. El $2$ no está en el rango (es la asíntota horizontal).

**Resultado final:** $\operatorname{Ran} f = \mathbb{R} \setminus \{2\}$
