---
titulo: "Derivada de la inversa de un polinomio de grado 5"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "intermedio"
metodo: "Teorema de la función inversa sin despejar la inversa"
orden: 4
---

## Enunciado

Sea $f(x) = x^5 + 2x - 1$. Justifica que $f$ tiene inversa y calcula $\left(f^{-1}\right)'(2)$ sin hallar $f^{-1}$.

## Solución

1. **Inyectividad**: $f'(x) = 5x^4 + 2 > 0$ para todo $x$, así que $f$ es estrictamente creciente y tiene inversa.
2. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
3. **Buscamos $a$** con $f(a) = 2$, probando valores sencillos:

   | $a$ | $0$ | $1$ |
   | --- | --- | --- |
   | $f(a)$ | $-1$ | $1 + 2 - 1 = 2$ |

   Entonces $a = 1$, es decir, $f^{-1}(2) = 1$.
4. **Derivada en $a$**: $f'(1) = 5 + 2 = 7$.
5. **Resultado**:

   $$
   \left(f^{-1}\right)'(2) = \frac{1}{f'(1)} = \frac{1}{7}
   $$

   No hizo falta despejar la inversa, que no tiene una fórmula sencilla.

**Resultado final:** $\left(f^{-1}\right)'(2) = \dfrac{1}{7}$
