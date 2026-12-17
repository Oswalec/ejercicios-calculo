---
titulo: "Sustitución con seno y coseno"
tema: "integrales"
seccion: "sustitucion"
dificultad: "basico"
metodo: "Sustitución u = sen x"
orden: 6
---

## Enunciado

Calcula $\displaystyle \int \operatorname{sen}^3 x\cos x\,dx$.

## Solución

1. Idea: $\cos x$ es la derivada de $\operatorname{sen} x$; lo que queda, $\operatorname{sen}^3 x$, es una potencia de $\operatorname{sen} x$.
2. Cambio de variable:

   $$
   u = \operatorname{sen} x \qquad du = \cos x\,dx
   $$

3. Sustituimos e integramos:

   $$
   \int \operatorname{sen}^3 x \cdot \cos x\,dx = \int u^3\,du = \frac{u^4}{4} + C
   $$

4. Regresamos a $x$: $\frac{\operatorname{sen}^4 x}{4} + C$.
5. Comprobación: $\left(\frac{\operatorname{sen}^4 x}{4}\right)' = \frac{4\operatorname{sen}^3 x \cdot \cos x}{4} = \operatorname{sen}^3 x\cos x$.

**Resultado final:** $\displaystyle \int \operatorname{sen}^3 x\cos x\,dx = \frac{\operatorname{sen}^4 x}{4} + C$
