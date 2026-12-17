---
titulo: "Función decreciente demostrada por definición"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "intermedio"
metodo: "Definición de función decreciente"
orden: 6
---

## Enunciado

Demuestra que $f(x) = \dfrac{1}{x}$ es decreciente en el intervalo $(0, \infty)$.

## Solución

1. **Definición**: $f$ es decreciente en $I$ si para todo $x_1, x_2 \in I$ con $x_1 < x_2$ se cumple $f(x_1) > f(x_2)$. Equivalentemente, $f(x_1) - f(x_2) > 0$.
2. **Tomamos** $0 < x_1 < x_2$ y calculamos la diferencia con denominador común:

   $$
   f(x_1) - f(x_2) = \frac{1}{x_1} - \frac{1}{x_2} = \frac{x_2 - x_1}{x_1x_2}
   $$

3. **Signo de cada parte**:
   - Numerador: $x_2 - x_1 > 0$, porque $x_1 < x_2$.
   - Denominador: $x_1x_2 > 0$, por ser producto de positivos.
4. **Conclusión**: el cociente es positivo, así que $f(x_1) > f(x_2)$, y $f$ es decreciente en $(0, \infty)$.

**Resultado final:** $f(x) = \dfrac{1}{x}$ es decreciente en $(0, \infty)$.
