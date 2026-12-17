---
titulo: "Radical cuando x tiende a −∞"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "Extracción de x del radical con √(x²) = |x|"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{2x - 3}
$$

## Solución

1. **Clave**: $\sqrt{x^2} = |x|$, y cuando $x \to -\infty$ tomamos $x < 0$, así que $|x| = -x$.
2. **Sacamos $x$ de la raíz**:

   $$
   \sqrt{x^2 + 1} = \sqrt{x^2\left(1 + \frac{1}{x^2}\right)} = |x|\sqrt{1 + \frac{1}{x^2}} = -x\sqrt{1 + \frac{1}{x^2}}
   $$

3. **Factorizamos el denominador**: $2x - 3 = x\left(2 - \frac{3}{x}\right)$.
4. **Simplificamos** $x$:

   $$
   \frac{-x\sqrt{1 + \frac{1}{x^2}}}{x\left(2 - \frac{3}{x}\right)} = -\frac{\sqrt{1 + \frac{1}{x^2}}}{2 - \frac{3}{x}}
   $$

5. **Pasamos al límite**:

   $$
   -\frac{\sqrt{1 + 0}}{2 - 0} = -\frac{1}{2}
   $$

   El signo negativo viene de $|x| = -x$; hacia $+\infty$ el límite sería $\frac{1}{2}$.

**Resultado final:** $\displaystyle \lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{2x - 3} = -\frac{1}{2}$
