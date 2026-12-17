---
titulo: "Descomposición de una función como compuesta"
tema: "funciones"
seccion: "composicion"
dificultad: "basico"
metodo: "Identificación de la función interior y la exterior"
orden: 9
---

## Enunciado

Expresa cada función como una composición $f \circ g$ de dos funciones más simples:

$$
H(x) = \sqrt{3x^2 + 1}, \qquad K(x) = e^{\cos x}
$$

## Solución

1. **Método**: se identifica qué operación se hace **primero** (función interior $g$) y cuál **al final** (función exterior $f$).
2. **Descomposición**:

   | Función | Primero (interior $g$) | Al final (exterior $f$) |
   | --- | --- | --- |
   | $H(x) = \sqrt{3x^2 + 1}$ | $g(x) = 3x^2 + 1$ | $f(u) = \sqrt{u}$ |
   | $K(x) = e^{\cos x}$ | $g(x) = \cos x$ | $f(u) = e^{u}$ |

3. **Comprobación**:

   $$
   f(g(x)) = \sqrt{3x^2 + 1} = H(x), \qquad f(g(x)) = e^{\cos x} = K(x)
   $$

4. La descomposición no es única, pero esta es la más natural y es la que se usa con la regla de la cadena.

**Resultado final:** $H = f \circ g$ con $g(x) = 3x^2 + 1$, $f(u) = \sqrt{u}$; $K = f \circ g$ con $g(x) = \cos x$, $f(u) = e^{u}$.
