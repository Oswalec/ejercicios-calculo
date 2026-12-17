---
titulo: "Integral con una raíz cúbica"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "basico"
metodo: "Sustitución u = x − 1"
orden: 3
---

## Enunciado

Calcula $\displaystyle \int x\sqrt[3]{x - 1}\,dx$.

## Solución

1. Tomamos como $u$ lo que está dentro de la raíz cúbica y expresamos el factor $x$ que sobra en términos de $u$:

   $$
   u = x - 1 \qquad du = dx \qquad x = u + 1
   $$

2. Sustituimos y distribuimos ($\sqrt[3]{u} = u^{1/3}$):

   $$
   \int x\sqrt[3]{x - 1}\,dx = \int (u + 1)u^{1/3}\,du = \int \left(u^{4/3} + u^{1/3}\right) du
   $$

3. Regla de la potencia:

   $$
   \int u^{4/3}\,du = \frac{u^{7/3}}{7/3} = \frac{3}{7}u^{7/3}, \qquad \int u^{1/3}\,du = \frac{u^{4/3}}{4/3} = \frac{3}{4}u^{4/3}
   $$

4. Regresamos a $x$: $\frac{3}{7}(x - 1)^{7/3} + \frac{3}{4}(x - 1)^{4/3} + C$.
5. Comprobación: la derivada es $(x - 1)^{4/3} + (x - 1)^{1/3} = (x - 1)^{1/3}\left[(x - 1) + 1\right] = x\sqrt[3]{x - 1}$.

**Resultado final:** $\displaystyle \int x\sqrt[3]{x - 1}\,dx = \frac{3}{7}(x - 1)^{7/3} + \frac{3}{4}(x - 1)^{4/3} + C$
