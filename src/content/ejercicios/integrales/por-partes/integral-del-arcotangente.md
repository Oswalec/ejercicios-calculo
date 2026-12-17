---
titulo: "Integral del arcotangente"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes con dv = dx y sustitución"
orden: 6
---

## Enunciado

Calcula $\displaystyle \int \arctan x\,dx$.

## Solución

1. Como con $\ln x$, vemos $\arctan x$ como $\arctan x \cdot 1$ y usamos integración por partes:

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. Elegimos $u = \arctan x$, cuya derivada es algebraica, y $dv = dx$:

   $$
   \begin{aligned}
   u &= \arctan x & dv &= dx \\
   du &= \frac{dx}{1 + x^2} & v &= x
   \end{aligned}
   $$

3. Aplicamos la fórmula:

   $$
   \int \arctan x\,dx = x\arctan x - \int \frac{x}{1 + x^2}\,dx
   $$

4. La integral que queda se resuelve por sustitución, con $w = 1 + x^2$ y $dw = 2x\,dx$:

   $$
   \int \frac{x}{1 + x^2}\,dx = \frac{1}{2}\int \frac{dw}{w} = \frac{1}{2}\ln\left(1 + x^2\right)
   $$

   (sin valor absoluto, porque $1 + x^2 > 0$).
5. Resultado: $x\arctan x - \frac{1}{2}\ln\left(1 + x^2\right) + C$.
6. Comprobación: $\left[x\arctan x - \frac{1}{2}\ln\left(1 + x^2\right)\right]' = \arctan x + \frac{x}{1 + x^2} - \frac{x}{1 + x^2} = \arctan x$.

**Resultado final:** $\displaystyle \int \arctan x\,dx = x\arctan x - \frac{1}{2}\ln\left(1 + x^2\right) + C$
