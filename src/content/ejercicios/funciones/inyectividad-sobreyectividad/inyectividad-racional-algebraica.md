---
titulo: "Demostración algebraica de inyectividad de una racional"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Definición f(a) = f(b) ⇒ a = b"
orden: 6
---

## Enunciado

Sea $f\colon \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{1\}$, $f(x) = \dfrac{x + 1}{x - 2}$. Demuestra que es biyectiva.

## Solución

1. **Inyectiva**: supongamos $f(a) = f(b)$, con $a, b \neq 2$, y multiplicamos en cruz:

   $$
   \frac{a + 1}{a - 2} = \frac{b + 1}{b - 2} \implies (a + 1)(b - 2) = (b + 1)(a - 2)
   $$

2. **Desarrollamos** y simplificamos ($ab$ y $-2$ se cancelan):

   $$
   ab - 2a + b - 2 = ab - 2b + a - 2 \implies -3a = -3b \implies a = b
   $$

3. **Sobreyectiva**: dado $y \neq 1$, resolvemos $y = \frac{x + 1}{x - 2}$:

   $$
   yx - 2y = x + 1 \implies x(y - 1) = 2y + 1 \implies x = \frac{2y + 1}{y - 1}
   $$

4. **Ese $x$ es válido**: existe porque $y \neq 1$, y además $x \neq 2$, pues $\frac{2y + 1}{y - 1} = 2$ daría $2y + 1 = 2y - 2$, imposible.
5. **Conclusión**: es biyectiva, y la fórmula del paso 3 es su inversa.

**Resultado final:** $f$ es biyectiva, con inversa $f^{-1}(x) = \dfrac{2x + 1}{x - 1}$.
