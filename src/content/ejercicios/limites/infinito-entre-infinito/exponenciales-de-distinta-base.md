---
titulo: "∞/∞ con exponenciales de distinta base"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "intermedio"
metodo: "División por la exponencial de mayor base"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{2^{x} + 3^{x}}{3^{x+1} - 2^{x}}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. La exponencial dominante es la de mayor base, $3^{x}$.
2. **Reescribimos** $3^{x+1} = 3 \cdot 3^{x}$ y dividimos todo entre $3^{x} > 0$:

   $$
   \frac{2^{x} + 3^{x}}{3 \cdot 3^{x} - 2^{x}} = \frac{\left(\frac{2}{3}\right)^{x} + 1}{3 - \left(\frac{2}{3}\right)^{x}}
   $$

3. **Clave**: como $0 < \frac{2}{3} < 1$, la potencia $\left(\frac{2}{3}\right)^{x} \to 0$ cuando $x \to \infty$.
4. **Pasamos al límite**:

   $$
   \frac{0 + 1}{3 - 0} = \frac{1}{3}
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{2^{x} + 3^{x}}{3^{x+1} - 2^{x}} = \frac{1}{3}$
