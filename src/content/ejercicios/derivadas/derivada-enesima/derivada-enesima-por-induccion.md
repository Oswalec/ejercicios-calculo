---
titulo: "Derivada enésima de x eˣ por inducción"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "intermedio"
metodo: "Conjetura y demostración por inducción"
orden: 7
---

## Enunciado

Conjetura una fórmula para la derivada de orden $n$ de $f(x) = xe^{x}$ y demuéstrala por inducción.

## Solución

1. **Primeras derivadas** con la regla del producto:

   | $n$ | $f^{(n)}(x)$ |
   | --- | --- |
   | $1$ | $e^{x} + xe^{x} = (x + 1)e^{x}$ |
   | $2$ | $e^{x} + (x + 1)e^{x} = (x + 2)e^{x}$ |
   | $3$ | $(x + 3)e^{x}$ |

2. **Conjetura**:

   $$
   f^{(n)}(x) = (x + n)e^{x}
   $$

3. **Caso base**: con $n = 1$ da $(x + 1)e^{x}$, que coincide con la tabla.
4. **Paso inductivo**: si $f^{(n)}(x) = (x + n)e^{x}$, derivando con la regla del producto,

   $$
   f^{(n + 1)}(x) = 1 \cdot e^{x} + (x + n)e^{x} = (x + n + 1)e^{x}
   $$

   que es la fórmula para $n + 1$.
5. **Conclusión**: por inducción, la fórmula vale para todo $n \ge 1$.

**Resultado final:** $f^{(n)}(x) = (x + n)e^{x}$
