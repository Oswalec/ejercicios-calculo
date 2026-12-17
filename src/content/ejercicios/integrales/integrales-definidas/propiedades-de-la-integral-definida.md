---
titulo: "Propiedades de la integral definida"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "basico"
metodo: "Aditividad, linealidad e inversión de límites"
orden: 5
---

## Enunciado

Si $\displaystyle \int_{0}^{3} f = 5$, $\displaystyle \int_{0}^{5} f = 2$ y $\displaystyle \int_{0}^{5} g = 4$, calcula $\displaystyle \int_{3}^{5} f$, $\displaystyle \int_{0}^{5}(2f - 3g)$ y $\displaystyle \int_{5}^{0} g$.

## Solución

1. Propiedades que usaremos:

   $$
   \begin{aligned}
   \text{Aditividad} &: \quad \int_{a}^{c} f = \int_{a}^{b} f + \int_{b}^{c} f \\
   \text{Linealidad} &: \quad \int_{a}^{b} (\alpha f + \beta g) = \alpha\int_{a}^{b} f + \beta\int_{a}^{b} g \\
   \text{Inversión de límites} &: \quad \int_{b}^{a} f = -\int_{a}^{b} f
   \end{aligned}
   $$

2. **Aditividad** en $[0, 5] = [0, 3] \cup [3, 5]$:

   $$
   \int_{0}^{5} f = \int_{0}^{3} f + \int_{3}^{5} f \implies 2 = 5 + \int_{3}^{5} f \implies \int_{3}^{5} f = -3
   $$

3. **Linealidad**:

   $$
   \int_{0}^{5} (2f - 3g) = 2\int_{0}^{5} f - 3\int_{0}^{5} g = 2(2) - 3(4) = -8
   $$

4. **Inversión de límites**:

   $$
   \int_{5}^{0} g = -\int_{0}^{5} g = -4
   $$

**Resultado final:** $\displaystyle \int_{3}^{5} f = -3$, $\displaystyle \int_{0}^{5}(2f - 3g) = -8$ y $\displaystyle \int_{5}^{0} g = -4$
