---
titulo: "Por partes repetida: x² sen x"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes aplicada dos veces"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int x^2\operatorname{sen} x\,dx$.

## Solución

1. Polinomio de grado $2$ por un seno: aplicamos integración por partes dos veces.

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. **Primera aplicación**, con $u = x^2$:

   $$
   \begin{aligned}
   u &= x^2 & dv &= \operatorname{sen} x\,dx \\
   du &= 2x\,dx & v &= -\cos x
   \end{aligned}
   $$

   $$
   \int x^2\operatorname{sen} x\,dx = -x^2\cos x - \int (-\cos x)\,2x\,dx = -x^2\cos x + 2\int x\cos x\,dx
   $$

3. **Segunda aplicación**, con $u = x$ y $dv = \cos x\,dx$ ($du = dx$, $v = \operatorname{sen} x$):

   $$
   \int x\cos x\,dx = x\operatorname{sen} x - \int \operatorname{sen} x\,dx = x\operatorname{sen} x + \cos x
   $$

4. Sustituimos: $-x^2\cos x + 2x\operatorname{sen} x + 2\cos x + C$.
5. Comprobación: la derivada es $-2x\cos x + x^2\operatorname{sen} x + 2\operatorname{sen} x + 2x\cos x - 2\operatorname{sen} x = x^2\operatorname{sen} x$.

**Resultado final:** $\displaystyle \int x^2\operatorname{sen} x\,dx = -x^2\cos x + 2x\operatorname{sen} x + 2\cos x + C$
