---
titulo: "Integración por partes del logaritmo natural"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes con dv = dx"
orden: 2
---

## Enunciado

Calcula la siguiente integral indefinida, para $x > 0$:

$$
\int \ln x\,dx
$$

## Solución

1. No hay fórmula directa para $\ln x$, pero podemos verlo como el producto $\ln x \cdot 1$ y usar integración por partes:

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. Elegimos $u = \ln x$, cuya derivada es algebraica, y $dv = dx$:

   $$
   \begin{aligned}
   u &= \ln x & dv &= dx \\
   du &= \frac{dx}{x} & v &= x
   \end{aligned}
   $$

3. Aplicamos la fórmula:

   $$
   \int \ln x\,dx = x\ln x - \int x \cdot \frac{1}{x}\,dx = x\ln x - \int dx = x\ln x - x + C
   $$

4. Comprobación: $(x\ln x - x)' = \ln x + x \cdot \frac{1}{x} - 1 = \ln x$.

**Resultado final:** $\displaystyle \int \ln x\,dx = x \ln x - x + C$
