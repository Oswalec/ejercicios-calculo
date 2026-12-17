---
titulo: "Composición de exponencial y logaritmo"
tema: "funciones"
seccion: "composicion"
dificultad: "intermedio"
metodo: "Propiedades e^(ln u) = u y dominio de la compuesta"
orden: 5
---

## Enunciado

Sean $f(x) = e^{x}$ y $g(x) = \ln(x + 1)$. Halla $f \circ g$ y $g \circ f$ con sus dominios.

## Solución

1. **$f \circ g$**:

   $$
   (f \circ g)(x) = e^{\ln(x + 1)}
   $$

   **Dominio**: $x$ debe estar en el dominio de $g$, $x + 1 > 0$, es decir, $x > -1$. La exponencial no agrega restricciones.
2. **Simplificamos** con la propiedad $e^{\ln u} = u$ para $u > 0$:

   $$
   (f \circ g)(x) = x + 1, \qquad x > -1
   $$

3. **$g \circ f$**:

   $$
   (g \circ f)(x) = \ln\left(e^{x} + 1\right)
   $$

   **Dominio**: se necesita $e^{x} + 1 > 0$, que siempre se cumple porque $e^{x} > 0$. Dominio: $\mathbb{R}$.

**Resultado final:** $(f \circ g)(x) = x + 1$ con dominio $(-1, \infty)$; $(g \circ f)(x) = \ln(e^{x} + 1)$ con dominio $\mathbb{R}$.
