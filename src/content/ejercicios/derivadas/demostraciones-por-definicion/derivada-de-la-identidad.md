---
titulo: "Derivada de f(x) = x por definición"
tema: "derivadas"
seccion: "demostraciones-por-definicion"
dificultad: "basico"
metodo: "Definición de derivada por límite"
orden: 2
---

## Enunciado

Demuestra por definición que si $f(x) = x$, entonces $f'(x) = 1$.

## Solución

1. Definición, con $f(x) = x$:

   $$
   f'(x) = \lim_{h \to 0} \frac{(x + h) - x}{h}
   $$

2. El numerador se simplifica: $(x + h) - x = h$.
3. Para $h \neq 0$ el cociente vale $\frac{h}{h} = 1$.
4. El límite de la constante $1$ es $1$, así que $f'(x) = 1$.
5. Geométricamente, la recta $y = x$ tiene pendiente $1$ en todo punto.

**Resultado final:** $\dfrac{d}{dx}(x) = 1$
