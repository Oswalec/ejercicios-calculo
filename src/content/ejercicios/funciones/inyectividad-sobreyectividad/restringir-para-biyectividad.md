---
titulo: "Restringir dominio y codominio para obtener una biyección"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Completación de cuadrados y restricción a una rama"
orden: 10
---

## Enunciado

Sea $f(x) = x^2 - 4x + 3$. Elige un dominio que contenga a $x = 5$ y un codominio adecuados para que $f$ sea biyectiva, y justifícalo.

## Solución

1. **Completamos cuadrados**:

   $$
   f(x) = x^2 - 4x + 3 = (x - 2)^2 - 1
   $$

   Vértice $(2, -1)$ y eje $x = 2$: en $\mathbb{R}$ no es inyectiva.
2. **Dominio**: para que contenga a $x = 5$, tomamos la rama derecha, $[2, \infty)$.
3. **Inyectiva en $[2, \infty)$**: si $f(a) = f(b)$, entonces $(a - 2)^2 = (b - 2)^2$. Como $a - 2 \ge 0$ y $b - 2 \ge 0$, al sacar raíz:

   $$
   a - 2 = b - 2 \implies a = b
   $$

4. **Codominio = rango**: $(x - 2)^2$ toma todos los valores $\ge 0$, así que $f(x) \ge -1$ y el rango es $[-1, \infty)$.
5. **Sobreyectiva** sobre $[-1, \infty)$: dado $y \ge -1$, el valor $x = 2 + \sqrt{y + 1} \ge 2$ cumple

   $$
   f(x) = \left(\sqrt{y + 1}\right)^2 - 1 = y
   $$

**Resultado final:** $f\colon [2, \infty) \to [-1, \infty)$ es biyectiva.
