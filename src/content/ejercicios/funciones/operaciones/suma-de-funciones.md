---
titulo: "Suma de funciones y su dominio"
tema: "funciones"
seccion: "operaciones"
dificultad: "basico"
metodo: "Dom(f + g) = Dom f ∩ Dom g"
orden: 1
---

## Enunciado

Sean $f(x) = \sqrt{x + 2}$ y $g(x) = \dfrac{1}{x - 1}$. Halla $(f + g)(x)$ y su dominio.

## Solución

1. **Definición** de la suma y de su dominio:

   $$
   (f + g)(x) = f(x) + g(x), \qquad \operatorname{Dom}(f + g) = \operatorname{Dom} f \cap \operatorname{Dom} g
   $$

2. **Sustituimos**:

   $$
   (f + g)(x) = \sqrt{x + 2} + \frac{1}{x - 1}
   $$

3. **Dominio de cada sumando**:

   | Función | Condición | Dominio |
   | --- | --- | --- |
   | $\sqrt{x + 2}$ | $x + 2 \ge 0$ | $[-2, \infty)$ |
   | $\frac{1}{x - 1}$ | $x - 1 \neq 0$ | $\mathbb{R} \setminus \{1\}$ |

4. **Intersecamos**: $[-2, \infty)$ sin el punto $1$, es decir, $[-2, 1) \cup (1, \infty)$.

**Resultado final:** $(f + g)(x) = \sqrt{x + 2} + \dfrac{1}{x - 1}$, con dominio $[-2, 1) \cup (1, \infty)$.
