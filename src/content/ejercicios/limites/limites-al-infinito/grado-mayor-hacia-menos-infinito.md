---
titulo: "Numerador de mayor grado cuando x tiende a −∞"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "División por la mayor potencia del denominador y análisis del signo"
orden: 4
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to -\infty} \frac{x^3 - 2x}{4x^2 + 1}
$$

## Solución

1. **Grados**: numerador $3$, denominador $2$. El límite será infinito; falta su signo.
2. **Método**: se divide numerador y denominador entre la mayor potencia de $x$ del denominador; así, todo término de la forma $\frac{c}{x^n}$ tiende a $0$. Aquí es $x^2$:

   $$
   \frac{x^3 - 2x}{4x^2 + 1} = \frac{x - \frac{2}{x}}{4 + \frac{1}{x^2}}
   $$

3. **Cada parte** cuando $x \to -\infty$:

   $$
   x - \frac{2}{x} \to -\infty, \qquad 4 + \frac{1}{x^2} \to 4 > 0
   $$

4. **Cociente**: $\frac{-\infty}{4} = -\infty$. Atajo: se comporta como $\frac{x^3}{4x^2} = \frac{x}{4}$, que tiende a $-\infty$.

**Resultado final:** $\displaystyle \lim_{x \to -\infty} \frac{x^3 - 2x}{4x^2 + 1} = -\infty$
