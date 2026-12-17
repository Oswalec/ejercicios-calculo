---
titulo: "Rango de una función radical"
tema: "funciones"
seccion: "rango"
dificultad: "intermedio"
metodo: "Acotación del radicando en el dominio"
orden: 5
---

## Enunciado

Halla el rango de

$$
f(x) = \sqrt{16 - x^2}
$$

## Solución

1. **Dominio**: $16 - x^2 \ge 0$, es decir, $-4 \le x \le 4$.
2. **Acotamos el radicando** en ese dominio:

   $$
   0 \le x^2 \le 16 \implies 0 \le 16 - x^2 \le 16
   $$

3. **Aplicamos la raíz**, que es creciente:

   $$
   0 \le \sqrt{16 - x^2} \le 4
   $$

4. **Todo $y \in [0, 4]$ se alcanza**: con $x = \sqrt{16 - y^2}$, que está en $[0, 4]$,

   $$
   f(x) = \sqrt{16 - \left(16 - y^2\right)} = \sqrt{y^2} = y, \qquad \text{pues } y \ge 0
   $$

5. Geométricamente, la gráfica es la semicircunferencia superior de radio $4$.

**Resultado final:** $\operatorname{Ran} f = [0, 4]$
