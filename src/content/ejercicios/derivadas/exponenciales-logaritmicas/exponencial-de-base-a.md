---
titulo: "Derivada de una exponencial de base a"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "basico"
metodo: "Fórmula (a^x)' = a^x ln a y regla del producto"
orden: 3
---

## Enunciado

Deriva $f(x) = 3^{x}$ y $g(x) = x \cdot 2^{x}$.

## Solución

1. Fórmula para una base $a > 0$: como $a^{x} = e^{x\ln a}$, la cadena da

   $$
   \frac{d}{dx}a^{x} = e^{x\ln a} \cdot \ln a = a^{x}\ln a
   $$

2. Para $f$, con $a = 3$: $f'(x) = 3^{x}\ln 3$.
3. Para $g$, que es un producto, usamos la regla del producto:

   $$
   (uv)' = u'v + uv'
   $$

   $$
   \begin{aligned}
   u &= x & v &= 2^{x} \\
   u' &= 1 & v' &= 2^{x}\ln 2
   \end{aligned}
   $$

4. Aplicamos y factorizamos $2^{x}$:

   $$
   g'(x) = 1 \cdot 2^{x} + x \cdot 2^{x}\ln 2 = 2^{x}(1 + x\ln 2)
   $$

**Resultado final:** $f'(x) = 3^{x}\ln 3$ y $g'(x) = 2^{x}(1 + x\ln 2)$
