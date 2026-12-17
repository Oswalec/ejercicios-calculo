---
titulo: "Elección de u y dv: x sec² x"
tema: "integrales"
seccion: "por-partes"
dificultad: "intermedio"
metodo: "Integración por partes con la elección adecuada"
orden: 10
---

## Enunciado

Calcula $\displaystyle \int x\sec^2 x\,dx$ y justifica la elección de $u$ y $dv$.

## Solución

1. Usamos integración por partes. La clave es elegir bien $u$ y $dv$:

   $$
   \int u\,dv = uv - \int v\,du
   $$
2. **Opción A**: $u = \sec^2 x$ y $dv = x\,dx$. Entonces $du = 2\sec^2 x\tan x\,dx$ y $v = \frac{x^2}{2}$, y la nueva integral sería $\int x^2\sec^2 x\tan x\,dx$: más complicada que la original. Se descarta.
3. **Opción B**: $u = x$, que se simplifica al derivar, y $dv = \sec^2 x\,dx$, que es fácil de integrar:

   $$
   \begin{aligned}
   u &= x & dv &= \sec^2 x\,dx \\
   du &= dx & v &= \tan x
   \end{aligned}
   $$

4. Aplicamos la fórmula:

   $$
   \int x\sec^2 x\,dx = x\tan x - \int \tan x\,dx
   $$

5. Integral de la tangente, por sustitución $w = \cos x$: $\int \tan x\,dx = \int \frac{\operatorname{sen} x}{\cos x}\,dx = -\ln|\cos x|$.
6. Resultado: $x\tan x + \ln|\cos x| + C$.
7. Comprobación: $\left(x\tan x + \ln|\cos x|\right)' = \tan x + x\sec^2 x - \tan x = x\sec^2 x$.

**Resultado final:** $\displaystyle \int x\sec^2 x\,dx = x\tan x + \ln|\cos x| + C$
