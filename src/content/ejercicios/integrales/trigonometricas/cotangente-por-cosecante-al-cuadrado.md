---
titulo: "Cotangente por cosecante al cuadrado"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Sustitución u = cot x"
orden: 8
---

## Enunciado

Calcula $\displaystyle \int \cot x\csc^2 x\,dx$.

## Solución

1. Idea: $(\cot x)' = -\csc^2 x$, así que $\csc^2 x\,dx$ es, salvo el signo, el diferencial de $\cot x$.
2. Cambio de variable:

   $$
   u = \cot x \qquad du = -\csc^2 x\,dx \implies \csc^2 x\,dx = -du
   $$

3. Sustituimos e integramos:

   $$
   \int \cot x \cdot \csc^2 x\,dx = -\int u\,du = -\frac{u^2}{2} + C
   $$

4. Regresamos a $x$: $-\frac{\cot^2 x}{2} + C$.
5. Comprobación: $\left(-\frac{\cot^2 x}{2}\right)' = -\cot x \cdot \left(-\csc^2 x\right) = \cot x\csc^2 x$.

**Resultado final:** $\displaystyle \int \cot x\csc^2 x\,dx = -\frac{\cot^2 x}{2} + C$
