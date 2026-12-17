---
titulo: "Sustitución con un radical: x√(x + 1)"
tema: "integrales"
seccion: "sustitucion"
dificultad: "intermedio"
metodo: "Sustitución u = x + 1 despejando x"
orden: 7
---

## Enunciado

Calcula $\displaystyle \int x\sqrt{x + 1}\,dx$.

## Solución

1. Tomamos como $u$ lo que está dentro de la raíz:

   $$
   u = x + 1 \qquad du = dx
   $$

2. Sobra el factor $x$. No se puede dejar en $x$: lo despejamos en términos de $u$, $x = u - 1$.
3. Sustituimos y distribuimos:

   $$
   \int x\sqrt{x + 1}\,dx = \int (u - 1)u^{1/2}\,du = \int \left(u^{3/2} - u^{1/2}\right) du
   $$

4. Regla de la potencia:

   $$
   \int u^{3/2}\,du = \frac{2}{5}u^{5/2}, \qquad \int u^{1/2}\,du = \frac{2}{3}u^{3/2}
   $$

5. Regresamos a $x$: $\frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2} + C$.
6. Comprobación: la derivada es $(x + 1)^{3/2} - (x + 1)^{1/2} = (x + 1)^{1/2}\left[(x + 1) - 1\right] = x\sqrt{x + 1}$.

**Resultado final:** $\displaystyle \int x\sqrt{x + 1}\,dx = \frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2} + C$
