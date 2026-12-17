---
titulo: "Derivada de la inversa de 3x + sen x"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "intermedio"
metodo: "Teorema de la función inversa"
orden: 6
---

## Enunciado

Sea $f(x) = 3x + \operatorname{sen} x$. Calcula $\left(f^{-1}\right)'(3\pi)$.

## Solución

1. **Inyectividad**: $f'(x) = 3 + \cos x \ge 3 - 1 = 2 > 0$, así que $f$ es creciente y tiene inversa.
2. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
3. **Buscamos $a$** con $f(a) = 3\pi$: en $a = \pi$,

   $$
   f(\pi) = 3\pi + \operatorname{sen}\pi = 3\pi + 0 = 3\pi
   $$

   Entonces $f^{-1}(3\pi) = \pi$.
4. **Derivada en $a$**: $f'(\pi) = 3 + \cos\pi = 3 - 1 = 2$.
5. **Resultado**:

   $$
   \left(f^{-1}\right)'(3\pi) = \frac{1}{2}
   $$

**Resultado final:** $\left(f^{-1}\right)'(3\pi) = \dfrac{1}{2}$
