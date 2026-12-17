---
titulo: "Fórmula de Leibniz para x² eˣ"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "avanzado"
metodo: "Fórmula de Leibniz para la derivada enésima de un producto"
orden: 10
---

## Enunciado

Usa la fórmula de Leibniz para hallar la derivada de orden $n$ de $f(x) = x^2e^{x}$ y calcula $f^{(20)}(0)$.

## Solución

1. **Fórmula de Leibniz**:

   $$
   (uv)^{(n)} = \sum_{k = 0}^{n} \binom{n}{k} u^{(k)}\,v^{(n - k)}
   $$

2. **Elegimos** $u = x^2$, porque sus derivadas se anulan pronto, y $v = e^{x}$, con $v^{(m)} = e^{x}$ para todo $m$:

   | $k$ | $0$ | $1$ | $2$ | $\ge 3$ |
   | --- | --- | --- | --- | --- |
   | $u^{(k)}$ | $x^2$ | $2x$ | $2$ | $0$ |
   | $\binom{n}{k}$ | $1$ | $n$ | $\frac{n(n - 1)}{2}$ | |

3. **Solo quedan tres términos**:

   $$
   f^{(n)}(x) = x^2e^{x} + n \cdot 2x\,e^{x} + \frac{n(n - 1)}{2} \cdot 2\,e^{x} = e^{x}\left[x^2 + 2nx + n(n - 1)\right]
   $$

4. **Evaluamos** en $n = 20$, $x = 0$: $f^{(20)}(0) = e^{0}\left[0 + 0 + 20 \cdot 19\right] = 380$.
5. **Comprobación** con $n = 1$: la fórmula da $e^{x}(x^2 + 2x)$, que coincide con la regla del producto.

**Resultado final:** $f^{(n)}(x) = e^{x}\left[x^2 + 2nx + n(n - 1)\right]$; $f^{(20)}(0) = 380$.
