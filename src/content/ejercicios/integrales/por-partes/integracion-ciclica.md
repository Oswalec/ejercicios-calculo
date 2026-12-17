---
titulo: "Integración por partes cíclica: eˣ sen x"
tema: "integrales"
seccion: "por-partes"
dificultad: "avanzado"
metodo: "Integración por partes dos veces y despeje de la integral"
orden: 7
---

## Enunciado

Calcula $\displaystyle \int e^{x}\operatorname{sen} x\,dx$.

## Solución

1. Ni $e^{x}$ ni $\operatorname{sen} x$ se simplifican al derivar. Integramos por partes dos veces hasta que reaparezca la integral original. Llamamos

   $$
   I = \int e^{x}\operatorname{sen} x\,dx
   $$

2. **Primera aplicación**:

   $$
   \begin{aligned}
   u &= \operatorname{sen} x & dv &= e^{x}\,dx \\
   du &= \cos x\,dx & v &= e^{x}
   \end{aligned}
   $$

   $$
   I = e^{x}\operatorname{sen} x - \int e^{x}\cos x\,dx
   $$

3. **Segunda aplicación**, con la misma elección ($u$ la trigonométrica: $u = \cos x$, $du = -\operatorname{sen} x\,dx$, $v = e^{x}$):

   $$
   \int e^{x}\cos x\,dx = e^{x}\cos x + \int e^{x}\operatorname{sen} x\,dx = e^{x}\cos x + I
   $$

4. Sustituimos. La integral original reaparece: es un ciclo.

   $$
   I = e^{x}\operatorname{sen} x - e^{x}\cos x - I
   $$

5. Despejamos $I$ como en una ecuación:

   $$
   2I = e^{x}(\operatorname{sen} x - \cos x) \implies I = \frac{e^{x}(\operatorname{sen} x - \cos x)}{2} + C
   $$

6. Comprobación: $\left[\frac{e^{x}(\operatorname{sen} x - \cos x)}{2}\right]' = \frac{e^{x}(\operatorname{sen} x - \cos x) + e^{x}(\cos x + \operatorname{sen} x)}{2} = e^{x}\operatorname{sen} x$.

**Resultado final:** $\displaystyle \int e^{x}\operatorname{sen} x\,dx = \frac{e^{x}(\operatorname{sen} x - \cos x)}{2} + C$
