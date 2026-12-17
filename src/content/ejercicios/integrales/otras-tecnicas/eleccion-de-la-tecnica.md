---
titulo: "Elegir la técnica: sustitución seguida de partes"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "avanzado"
metodo: "Sustitución u = x² y luego integración por partes"
orden: 9
---

## Enunciado

Calcula $\displaystyle \int x^3e^{x^2}\,dx$.

## Solución

1. Análisis: $e^{x^2}$ no tiene primitiva elemental por sí sola, pero hay un factor $x$ disponible para la sustitución $u = x^2$. Separamos ese factor:

   $$
   x^3e^{x^2}\,dx = x^2 \cdot e^{x^2} \cdot x\,dx
   $$

2. **Sustitución**:

   $$
   u = x^2 \qquad du = 2x\,dx \implies x\,dx = \frac{du}{2}
   $$

   El $x^2$ restante también se expresa con $u$:

   $$
   \int x^2e^{x^2} \cdot x\,dx = \frac{1}{2}\int ue^{u}\,du
   $$

3. **Por partes**, con $u$ como polinomio (para no confundir, llamamos $w = u$ y $dv = e^{u}\,du$, con $dw = du$ y $v = e^{u}$):

   $$
   \int ue^{u}\,du = ue^{u} - \int e^{u}\,du = (u - 1)e^{u}
   $$

4. Regresamos a $x$: $\frac{1}{2}\left(x^2 - 1\right)e^{x^2} + C$.
5. Comprobación: $\left[\frac{1}{2}\left(x^2 - 1\right)e^{x^2}\right]' = xe^{x^2} + \frac{1}{2}\left(x^2 - 1\right)e^{x^2} \cdot 2x = xe^{x^2} + \left(x^3 - x\right)e^{x^2} = x^3e^{x^2}$.

**Resultado final:** $\displaystyle \int x^3e^{x^2}\,dx = \frac{1}{2}\left(x^2 - 1\right)e^{x^2} + C$
