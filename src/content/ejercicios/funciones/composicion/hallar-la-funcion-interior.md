---
titulo: "Hallar la función interior de una composición"
tema: "funciones"
seccion: "composicion"
dificultad: "intermedio"
metodo: "Igualación de expresiones y despeje"
orden: 10
---

## Enunciado

Si $f(x) = 2x + 3$ y $(f \circ g)(x) = 6x^2 - 1$, halla $g(x)$.

## Solución

1. **Definición**: $f$ duplica y suma $3$, así que

   $$
   (f \circ g)(x) = f(g(x)) = 2g(x) + 3
   $$

2. **Igualamos** con la expresión dada:

   $$
   2g(x) + 3 = 6x^2 - 1
   $$

3. **Despejamos** $g(x)$:

   $$
   2g(x) = 6x^2 - 4 \implies g(x) = 3x^2 - 2
   $$

4. **Comprobación**:

   $$
   f\left(3x^2 - 2\right) = 2\left(3x^2 - 2\right) + 3 = 6x^2 - 1
   $$

**Resultado final:** $g(x) = 3x^2 - 2$
