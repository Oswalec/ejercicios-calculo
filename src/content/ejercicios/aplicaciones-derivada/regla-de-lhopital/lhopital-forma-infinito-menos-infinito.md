---
titulo: "Una forma ∞ − ∞ con exponencial"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "intermedio"
metodo: "Común denominador y L'Hôpital dos veces"
orden: 7
---

## Enunciado

Calcula

$$
\lim_{x \to 0} \left(\frac{1}{x} - \frac{1}{e^{x} - 1}\right)
$$

## Solución

1. **Forma**: cuando $x \to 0^+$ ambos términos tienden a $+\infty$, así que es $\infty - \infty$.
2. **Común denominador**, para tener un cociente:

   $$
   \frac{1}{x} - \frac{1}{e^{x} - 1} = \frac{e^{x} - 1 - x}{x\left(e^{x} - 1\right)} \qquad \left(\frac{0}{0}\right)
   $$

3. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
4. **Aplicaciones sucesivas**:

   | Paso | Cociente | Al sustituir $x = 0$ |
   | --- | --- | --- |
   | $1$ | $\frac{e^{x} - 1}{e^{x} - 1 + xe^{x}}$ | $\frac{0}{0}$ |
   | $2$ | $\frac{e^{x}}{2e^{x} + xe^{x}}$ | $\frac{1}{2}$ |

5. **Resultado**: el límite es $\frac{1}{2}$, por ambos lados.

**Resultado final:** $\displaystyle \lim_{x \to 0} \left(\frac{1}{x} - \frac{1}{e^{x} - 1}\right) = \frac{1}{2}$
