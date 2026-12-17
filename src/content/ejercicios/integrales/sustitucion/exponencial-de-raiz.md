---
titulo: "Sustitución con la raíz en el exponente"
tema: "integrales"
seccion: "sustitucion"
dificultad: "intermedio"
metodo: "Sustitución u = √x"
orden: 10
---

## Enunciado

Calcula $\displaystyle \int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx$, para $x > 0$.

## Solución

1. Idea: la derivada de $\sqrt{x}$ es $\frac{1}{2\sqrt{x}}$, y en el integrando aparece $\frac{1}{\sqrt{x}}$ (falta solo la constante).
2. Cambio de variable:

   $$
   u = \sqrt{x} \qquad du = \frac{dx}{2\sqrt{x}} \implies \frac{dx}{\sqrt{x}} = 2\,du
   $$

3. Sustituimos e integramos:

   $$
   \int e^{\sqrt{x}} \cdot \frac{dx}{\sqrt{x}} = \int e^{u} \cdot 2\,du = 2e^{u} + C
   $$

4. Regresamos a $x$: $2e^{\sqrt{x}} + C$.
5. Comprobación: $\left(2e^{\sqrt{x}}\right)' = 2e^{\sqrt{x}} \cdot \frac{1}{2\sqrt{x}} = \frac{e^{\sqrt{x}}}{\sqrt{x}}$.

**Resultado final:** $\displaystyle \int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx = 2e^{\sqrt{x}} + C$
