---
titulo: "Derivada de xⁿ por definición"
tema: "derivadas"
seccion: "demostraciones-por-definicion"
dificultad: "avanzado"
metodo: "Definición de derivada y binomio de Newton"
orden: 5
---

## Enunciado

Demuestra por definición que, para todo entero $n \ge 1$, $\dfrac{d}{dx}\left(x^n\right) = n x^{n-1}$.

## Solución

1. Definición, con $f(x) = x^n$:

   $$
   f'(x) = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h}
   $$

2. Binomio de Newton, con $\binom{n}{1} = n$:

   $$
   (x + h)^n = x^n + n x^{n-1}h + \binom{n}{2}x^{n-2}h^2 + \cdots + h^n
   $$

3. Restamos $x^n$ y sacamos $h^2$ de los términos de grado $\ge 2$:

   $$
   (x + h)^n - x^n = n x^{n-1}h + h^2\left[\binom{n}{2}x^{n-2} + \cdots + h^{n-2}\right]
   $$

4. Dividimos entre $h \neq 0$:

   $$
   \frac{(x + h)^n - x^n}{h} = n x^{n-1} + h\left[\binom{n}{2}x^{n-2} + \cdots + h^{n-2}\right]
   $$

5. Límite: la expresión entre corchetes es un polinomio en $h$, con límite finito; multiplicada por $h$, tiende a $0$. Queda

   $$
   f'(x) = n x^{n-1}
   $$

**Resultado final:** $\dfrac{d}{dx}\left(x^n\right) = n x^{n-1}$ para todo entero $n \ge 1$.
