---
titulo: "Derivada de la inversa de una función con exponencial"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "intermedio"
metodo: "Teorema de la función inversa"
orden: 5
---

## Enunciado

Sea $f(x) = e^{2x} + x$. Calcula $\left(f^{-1}\right)'(1)$.

## Solución

1. **Inyectividad**: $f'(x) = 2e^{2x} + 1 > 0$, así que $f$ es creciente y tiene inversa.
2. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
3. **Buscamos $a$** con $f(a) = 1$: en $a = 0$, $f(0) = e^{0} + 0 = 1$. Entonces $f^{-1}(1) = 0$.
4. **Derivada en $a$**: $f'(0) = 2e^{0} + 1 = 3$.
5. **Resultado**:

   $$
   \left(f^{-1}\right)'(1) = \frac{1}{3}
   $$

**Resultado final:** $\left(f^{-1}\right)'(1) = \dfrac{1}{3}$
