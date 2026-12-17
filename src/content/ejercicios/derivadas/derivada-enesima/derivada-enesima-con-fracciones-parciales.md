---
titulo: "Derivada enésima de 1/(x² − 1)"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "avanzado"
metodo: "Fracciones parciales y derivada enésima de cada término"
orden: 9
---

## Enunciado

Halla la derivada de orden $n$ de $f(x) = \dfrac{1}{x^2 - 1}$.

## Solución

1. **Idea**: separar en fracciones simples, cuya derivada enésima se conoce.
2. **Fracciones parciales**:

   $$
   \frac{1}{x^2 - 1} = \frac{A}{x - 1} + \frac{B}{x + 1}
   $$

   Con $x = 1$: $A = \frac{1}{2}$; con $x = -1$: $B = -\frac{1}{2}$.
3. **Fórmula conocida**: para una constante $c$,

   $$
   \left(\frac{1}{x - c}\right)^{(n)} = \frac{(-1)^{n}\,n!}{(x - c)^{n + 1}}
   $$

4. **Aplicamos** a cada término:

   $$
   f^{(n)}(x) = \frac{(-1)^{n}\,n!}{2}\left[\frac{1}{(x - 1)^{n + 1}} - \frac{1}{(x + 1)^{n + 1}}\right]
   $$

5. **Comprobación** con $n = 1$: el corchete vale $\frac{(x + 1)^2 - (x - 1)^2}{(x^2 - 1)^2} = \frac{4x}{(x^2 - 1)^2}$, y por $-\frac{1}{2}$ da $-\frac{2x}{(x^2 - 1)^2}$, que es la derivada directa de $(x^2 - 1)^{-1}$.

**Resultado final:** $f^{(n)}(x) = \dfrac{(-1)^{n}\,n!}{2}\left[\dfrac{1}{(x - 1)^{n + 1}} - \dfrac{1}{(x + 1)^{n + 1}}\right]$
