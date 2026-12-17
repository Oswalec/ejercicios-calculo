---
titulo: "Cambio de variable con exponencial"
tema: "integrales"
seccion: "sustitucion"
dificultad: "intermedio"
metodo: "Sustitución u = x²"
orden: 3
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int x e^{x^2}\,dx
$$

## Solución

1. Idea: el exponente $x^2$ tiene derivada $2x$, y en el integrando aparece $x$ (falta solo la constante $2$).
2. Cambio de variable:

   $$
   u = x^2 \qquad du = 2x\,dx \implies x\,dx = \frac{du}{2}
   $$

3. Sustituimos:

   $$
   \int e^{x^2} \cdot x\,dx = \int e^{u} \cdot \frac{du}{2} = \frac{1}{2}\int e^{u}\,du
   $$

4. Integramos: $\frac{1}{2}e^{u} + C$.
5. Regresamos a $x$: $\frac{e^{x^2}}{2} + C$.
6. Comprobación: $\left(\frac{e^{x^2}}{2}\right)' = \frac{e^{x^2} \cdot 2x}{2} = xe^{x^2}$.

**Resultado final:** $\displaystyle \int x e^{x^2}\,dx = \frac{e^{x^2}}{2} + C$
