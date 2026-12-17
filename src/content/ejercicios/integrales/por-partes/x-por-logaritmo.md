---
titulo: "Por partes con logaritmo: x ln x"
tema: "integrales"
seccion: "por-partes"
dificultad: "basico"
metodo: "Integración por partes con u = ln x"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int x\ln x\,dx$, para $x > 0$.

## Solución

1. Usamos integración por partes:

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. Aquí **no** conviene $u = x$, porque habría que integrar $\ln x$ y la integral se complica. Conviene $u = \ln x$, cuya derivada es algebraica:

   $$
   \begin{aligned}
   u &= \ln x & dv &= x\,dx \\
   du &= \frac{dx}{x} & v &= \frac{x^2}{2}
   \end{aligned}
   $$

3. Aplicamos la fórmula y simplificamos la nueva integral:

   $$
   \int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2} \cdot \frac{1}{x}\,dx = \frac{x^2}{2}\ln x - \int \frac{x}{2}\,dx
   $$

4. Integramos: $\int \frac{x}{2}\,dx = \frac{x^2}{4}$, así que el resultado es $\frac{x^2}{2}\ln x - \frac{x^2}{4} + C$.
5. Comprobación: $\left(\frac{x^2}{2}\ln x - \frac{x^2}{4}\right)' = x\ln x + \frac{x}{2} - \frac{x}{2} = x\ln x$.

**Resultado final:** $\displaystyle \int x\ln x\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + C$
