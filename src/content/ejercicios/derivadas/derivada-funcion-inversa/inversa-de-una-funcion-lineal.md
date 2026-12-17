---
titulo: "Derivada de la inversa de una función lineal"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "basico"
metodo: "Inversa explícita y teorema de la función inversa"
orden: 1
---

## Enunciado

Sea $f(x) = 2x + 3$. Calcula $\left(f^{-1}\right)'(x)$ de dos formas: despejando la inversa y con el teorema de la función inversa.

## Solución

1. **Forma 1, despejando la inversa**: de $y = 2x + 3$ se obtiene $x = \frac{y - 3}{2}$; intercambiando variables,

   $$
   f^{-1}(x) = \frac{x - 3}{2} \implies \left(f^{-1}\right)'(x) = \frac{1}{2}
   $$

2. **Forma 2, con el teorema**: en forma general,

   $$
   \left(f^{-1}\right)'(x) = \frac{1}{f'\left(f^{-1}(x)\right)}
   $$

3. **Derivada de $f$**: $f'(x) = 2$ para todo $x$, así que $f'\left(f^{-1}(x)\right) = 2$ y $\left(f^{-1}\right)'(x) = \frac{1}{2}$.
4. **Interpretación**: la gráfica de $f^{-1}$ es la reflexión de la de $f$ respecto de $y = x$; una recta de pendiente $2$ se refleja en una de pendiente $\frac{1}{2}$.

**Resultado final:** $\left(f^{-1}\right)'(x) = \dfrac{1}{2}$ para todo $x$.
