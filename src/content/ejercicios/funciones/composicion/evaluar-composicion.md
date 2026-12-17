---
titulo: "Evaluación de una composición en un punto"
tema: "funciones"
seccion: "composicion"
dificultad: "basico"
metodo: "Evaluación de adentro hacia afuera"
orden: 2
---

## Enunciado

Sean $f(x) = \sqrt{x + 7}$ y $g(x) = x^2 - 1$. Calcula $(f \circ g)(3)$ y $(g \circ f)(2)$.

## Solución

1. **Regla**: para evaluar una composición se trabaja **de adentro hacia afuera**.
2. **$(f \circ g)(3) = f(g(3))$**:

   $$
   g(3) = 9 - 1 = 8 \implies f(8) = \sqrt{8 + 7} = \sqrt{15}
   $$

3. **$(g \circ f)(2) = g(f(2))$**:

   $$
   f(2) = \sqrt{2 + 7} = \sqrt{9} = 3 \implies g(3) = 9 - 1 = 8
   $$

**Resultado final:** $(f \circ g)(3) = \sqrt{15}$ y $(g \circ f)(2) = 8$
