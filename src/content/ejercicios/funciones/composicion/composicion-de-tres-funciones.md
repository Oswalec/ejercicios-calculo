---
titulo: "Composición de tres funciones"
tema: "funciones"
seccion: "composicion"
dificultad: "intermedio"
metodo: "Composición de adentro hacia afuera"
orden: 8
---

## Enunciado

Sean $f(x) = x^2$, $g(x) = x + 1$ y $h(x) = \sqrt{x}$. Halla $(f \circ g \circ h)(x)$, su dominio y su valor en $x = 4$.

## Solución

1. **Orden**: en $f(g(h(x)))$ se aplica primero $h$, luego $g$ y al final $f$.
2. **Paso a paso**:

   | Paso | Función | Resultado |
   | --- | --- | --- |
   | 1 | $h(x) = \sqrt{x}$ | $\sqrt{x}$ |
   | 2 | $g(u) = u + 1$ | $\sqrt{x} + 1$ |
   | 3 | $f(v) = v^2$ | $\left(\sqrt{x} + 1\right)^2$ |

3. **Dominio**: $h$ exige $x \ge 0$; $g$ y $f$ están definidas en todo $\mathbb{R}$. El dominio es $[0, \infty)$.
4. **Evaluamos** en $x = 4$:

   $$
   \left(\sqrt{4} + 1\right)^2 = (2 + 1)^2 = 9
   $$

**Resultado final:** $(f \circ g \circ h)(x) = (\sqrt{x} + 1)^2$, con dominio $[0, \infty)$ y valor $9$ en $x = 4$.
