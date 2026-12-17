---
titulo: "Integración por partes con exponencial"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes"
orden: 1
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int x e^{x}\,dx
$$

## Solución

1. Es el producto de un polinomio por una exponencial. Usamos integración por partes:

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. Elegimos $u = x$, que se simplifica al derivar, y $dv = e^{x}\,dx$, que es fácil de integrar:

   $$
   \begin{aligned}
   u &= x & dv &= e^{x}\,dx \\
   du &= dx & v &= e^{x}
   \end{aligned}
   $$

3. Aplicamos la fórmula:

   $$
   \int xe^{x}\,dx = xe^{x} - \int e^{x}\,dx = xe^{x} - e^{x} + C
   $$

4. Factorizamos: $e^{x}(x - 1) + C$.
5. Comprobación: $\left[e^{x}(x - 1)\right]' = e^{x}(x - 1) + e^{x} = xe^{x}$.

**Resultado final:** $\displaystyle \int x e^{x}\,dx = e^{x}(x - 1) + C$
