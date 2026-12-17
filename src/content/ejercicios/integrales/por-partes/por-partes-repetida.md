---
titulo: "Integración por partes repetida: x² eˣ"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes aplicada dos veces"
orden: 4
---

## Enunciado

Calcula $\displaystyle \int x^2e^{x}\,dx$.

## Solución

1. Usamos integración por partes; cada aplicación baja en uno el grado del polinomio.

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. **Primera aplicación**, con $u = x^2$:

   $$
   \begin{aligned}
   u &= x^2 & dv &= e^{x}\,dx \\
   du &= 2x\,dx & v &= e^{x}
   \end{aligned}
   $$

   $$
   \int x^2e^{x}\,dx = x^2e^{x} - 2\int xe^{x}\,dx
   $$

3. **Segunda aplicación**, en $\int xe^{x}\,dx$, con $u = x$ y $dv = e^{x}\,dx$ ($du = dx$, $v = e^{x}$):

   $$
   \int xe^{x}\,dx = xe^{x} - \int e^{x}\,dx = xe^{x} - e^{x}
   $$

4. Sustituimos y factorizamos:

   $$
   x^2e^{x} - 2\left(xe^{x} - e^{x}\right) + C = e^{x}\left(x^2 - 2x + 2\right) + C
   $$

5. Comprobación: $\left[e^{x}\left(x^2 - 2x + 2\right)\right]' = e^{x}\left(x^2 - 2x + 2\right) + e^{x}(2x - 2) = x^2e^{x}$.

**Resultado final:** $\displaystyle \int x^2e^{x}\,dx = e^{x}\left(x^2 - 2x + 2\right) + C$
