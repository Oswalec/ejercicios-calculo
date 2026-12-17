---
titulo: "Teorema de Heine-Cantor y un δ explícito para √x"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "avanzado"
metodo: "Teorema de Heine-Cantor y desigualdad |√x − √y| ≤ √|x − y|"
orden: 5
---

## Enunciado

Justifica que $f(x) = \sqrt{x}$ es uniformemente continua en $[0, 4]$ y halla un $\delta$ explícito en función de $\varepsilon$.

## Solución

1. **Teorema de Heine-Cantor**: toda función continua en un intervalo cerrado y acotado es uniformemente continua en él. Como $\sqrt{x}$ es continua en $[0, 4]$, ya sabemos que lo es; falta un $\delta$ explícito.
2. **Desigualdad auxiliar**: si $0 \le y \le x$, entonces

   $$
   \sqrt{x} - \sqrt{y} \le \sqrt{x - y}
   $$

   Elevando al cuadrado (ambos lados $\ge 0$): $x - 2\sqrt{xy} + y \le x - y$, que equivale a $y \le \sqrt{xy}$. Es cierto, porque $y = \sqrt{y}\sqrt{y} \le \sqrt{y}\sqrt{x}$.
3. **Por simetría**, para $x, y \ge 0$:

   $$
   \left|\sqrt{x} - \sqrt{y}\right| \le \sqrt{|x - y|}
   $$

4. **Elegimos $\delta = \varepsilon^2$**: si $|x - y| < \varepsilon^2$,

   $$
   \left|\sqrt{x} - \sqrt{y}\right| \le \sqrt{|x - y|} < \sqrt{\varepsilon^2} = \varepsilon
   $$

   Este $\delta$ no depende del punto (de hecho sirve en todo $[0, \infty)$).

**Resultado final:** $\sqrt{x}$ es uniformemente continua en $[0, 4]$ (de hecho en $[0, \infty)$), con $\delta = \varepsilon^2$.
