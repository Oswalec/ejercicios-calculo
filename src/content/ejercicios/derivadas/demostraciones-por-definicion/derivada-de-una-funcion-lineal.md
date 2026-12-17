---
titulo: "Derivada de una función lineal por definición"
tema: "derivadas"
seccion: "demostraciones-por-definicion"
dificultad: "basico"
metodo: "Definición de derivada por límite"
orden: 3
---

## Enunciado

Demuestra por definición que si $f(x) = mx + b$, entonces $f'(x) = m$.

## Solución

1. Definición:

   $$
   f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
   $$

2. Calculamos $f(x + h)$ y la diferencia:

   $$
   f(x + h) = m(x + h) + b = mx + mh + b \implies f(x + h) - f(x) = mh
   $$

3. Para $h \neq 0$: $\frac{mh}{h} = m$.
4. El límite cuando $h \to 0$ es $m$.
5. Interpretación: la derivada de una función lineal es su pendiente, la misma en todo punto.

**Resultado final:** $\dfrac{d}{dx}(mx + b) = m$
