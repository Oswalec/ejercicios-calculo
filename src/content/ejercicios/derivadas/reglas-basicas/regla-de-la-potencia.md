---
titulo: "Derivada de un polinomio con la regla de la potencia"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "basico"
metodo: "Regla de la potencia"
orden: 1
---

## Enunciado

Deriva la siguiente función:

$$
f(x) = 4x^5 - 3x^2 + 7x - 2
$$

## Solución

1. Reglas que usaremos:

   $$
   \frac{d}{dx}\left(x^n\right) = nx^{n-1}, \qquad \frac{d}{dx}(c) = 0, \qquad \frac{d}{dx}\left[cf(x)\right] = c\,f'(x)
   $$

   y la derivada de una suma es la suma de las derivadas.
2. Derivamos término a término:

   $$
   \begin{aligned}
   \frac{d}{dx}\left(4x^5\right) &= 4 \cdot 5x^4 = 20x^4 \\
   \frac{d}{dx}\left(-3x^2\right) &= -3 \cdot 2x = -6x \\
   \frac{d}{dx}(7x) &= 7 \\
   \frac{d}{dx}(-2) &= 0
   \end{aligned}
   $$

3. Sumamos: $f'(x) = 20x^4 - 6x + 7$.

**Resultado final:** $f'(x) = 20x^4 - 6x + 7$
