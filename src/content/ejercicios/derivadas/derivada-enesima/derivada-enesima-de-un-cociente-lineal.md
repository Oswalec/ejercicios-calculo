---
titulo: "Derivada enésima de 1/(2x + 1)"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "intermedio"
metodo: "Patrón con regla de la cadena"
orden: 6
---

## Enunciado

Halla la derivada de orden $n$ de $f(x) = \dfrac{1}{2x + 1}$.

## Solución

1. **Escribimos** $f(x) = (2x + 1)^{-1}$. Cada derivada baja el exponente y, por la regla de la cadena, multiplica por $2$.
2. **Primeras derivadas**:

   | $n$ | $f^{(n)}(x)$ |
   | --- | --- |
   | $1$ | $-1 \cdot 2\,(2x + 1)^{-2}$ |
   | $2$ | $(-1)(-2) \cdot 2^2\,(2x + 1)^{-3}$ |
   | $3$ | $(-1)(-2)(-3) \cdot 2^3\,(2x + 1)^{-4}$ |

3. **Patrón**: el producto $(-1)(-2)\cdots(-n)$ es $(-1)^n n!$, así que

   $$
   f^{(n)}(x) = \frac{(-1)^{n}\,n!\,2^{n}}{(2x + 1)^{n + 1}}
   $$

4. **Comprobación** con $n = 2$: la fórmula da $\frac{2 \cdot 4}{(2x + 1)^3} = \frac{8}{(2x + 1)^3}$, y derivando $-2(2x + 1)^{-2}$ se obtiene $8(2x + 1)^{-3}$.

**Resultado final:** $f^{(n)}(x) = \dfrac{(-1)^{n}\,n!\,2^{n}}{(2x + 1)^{n + 1}}$
