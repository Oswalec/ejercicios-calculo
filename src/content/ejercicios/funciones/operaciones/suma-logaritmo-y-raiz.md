---
titulo: "Dominio de la suma de un logaritmo y una raíz"
tema: "funciones"
seccion: "operaciones"
dificultad: "basico"
metodo: "Dom(f + g) = Dom f ∩ Dom g"
orden: 8
---

## Enunciado

Sean $f(x) = \ln x$ y $g(x) = \sqrt{3 - x}$. Halla el dominio de $f + g$ y calcula $(f + g)(1)$.

## Solución

1. **Dominio de cada sumando**:

   | Función | Condición | Dominio |
   | --- | --- | --- |
   | $\ln x$ | $x > 0$ | $(0, \infty)$ |
   | $\sqrt{3 - x}$ | $3 - x \ge 0$ | $(-\infty, 3]$ |

2. **Intersección**:

   $$
   \operatorname{Dom}(f + g) = (0, \infty) \cap (-\infty, 3] = (0, 3]
   $$

3. **Evaluamos** en $1$, que está en el dominio:

   $$
   (f + g)(1) = \ln 1 + \sqrt{3 - 1} = 0 + \sqrt{2} = \sqrt{2}
   $$

**Resultado final:** $\operatorname{Dom}(f + g) = (0, 3]$ y $(f + g)(1) = \sqrt{2}$
