---
titulo: "La función derivada por definición"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Definición de derivada por límite en un punto genérico"
orden: 9
---

## Enunciado

Usa la definición para hallar $f'(x)$ si $f(x) = 2x^2 - 5x + 1$.

## Solución

1. Definición de la función derivada (con $x$ fijo):

   $$
   f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
   $$

2. Calculamos $f(x + h)$ desarrollando el cuadrado:

   $$
   f(x + h) = 2(x + h)^2 - 5(x + h) + 1 = 2x^2 + 4xh + 2h^2 - 5x - 5h + 1
   $$

3. Restamos $f(x) = 2x^2 - 5x + 1$; se cancelan los términos sin $h$:

   $$
   f(x + h) - f(x) = 4xh + 2h^2 - 5h = h(4x + 2h - 5)
   $$

4. Dividimos entre $h \neq 0$ y tomamos el límite:

   $$
   f'(x) = \lim_{h \to 0} (4x + 2h - 5) = 4x - 5
   $$

5. Comprobación con las reglas: $(2x^2 - 5x + 1)' = 4x - 5$.

**Resultado final:** $f'(x) = 4x - 5$
