---
titulo: "Dominio del cociente de dos raíces"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Intersección de dominios y exclusión de ceros del denominador"
orden: 7
---

## Enunciado

Sean $f(x) = \sqrt{4 - x}$ y $g(x) = \sqrt{x + 1}$. Halla el dominio de $\dfrac{f}{g}$.

## Solución

1. **Dominio de cada raíz**:

   | Función | Condición | Dominio |
   | --- | --- | --- |
   | $f(x) = \sqrt{4 - x}$ | $4 - x \ge 0$ | $x \le 4$ |
   | $g(x) = \sqrt{x + 1}$ | $x + 1 \ge 0$ | $x \ge -1$ |

2. **Intersección**: $[-1, 4]$.
3. **Ceros del denominador**: $\sqrt{x + 1} = 0$ si $x = -1$. Se quita ese extremo.
4. **Resultado**: $(-1, 4]$. El extremo $4$ sí se incluye, porque allí el numerador vale $0$ y el denominador $\sqrt{5} \neq 0$.

**Resultado final:** $\operatorname{Dom}\left(\dfrac{f}{g}\right) = (-1, 4]$
