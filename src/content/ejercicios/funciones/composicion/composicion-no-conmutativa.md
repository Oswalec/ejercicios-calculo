---
titulo: "La composición no es conmutativa"
tema: "funciones"
seccion: "composicion"
dificultad: "basico"
metodo: "Definición (f ∘ g)(x) = f(g(x))"
orden: 1
---

## Enunciado

Sean $f(x) = 2x + 1$ y $g(x) = x^2$. Halla $(f \circ g)(x)$ y $(g \circ f)(x)$ y compáralas.

## Solución

1. **Definición**: se aplica primero la función de la derecha:

   $$
   (f \circ g)(x) = f(g(x))
   $$

2. **$f \circ g$**: primero $g$ (elevar al cuadrado), luego $f$ (duplicar y sumar $1$):

   $$
   (f \circ g)(x) = f\left(x^2\right) = 2x^2 + 1
   $$

3. **$g \circ f$**: primero $f$, luego $g$:

   $$
   (g \circ f)(x) = g(2x + 1) = (2x + 1)^2 = 4x^2 + 4x + 1
   $$

4. **Comparamos** en $x = 1$: $(f \circ g)(1) = 3$ y $(g \circ f)(1) = 9$. En general, $f \circ g \neq g \circ f$: el orden importa.

**Resultado final:** $(f \circ g)(x) = 2x^2 + 1$ y $(g \circ f)(x) = 4x^2 + 4x + 1$; son distintas.
