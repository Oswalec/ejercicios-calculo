---
titulo: "Hallar una función a partir de su segunda derivada"
tema: "integrales"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Integración sucesiva con dos condiciones"
orden: 7
---

## Enunciado

Halla $f$ si $f''(x) = 12x$, $f'(0) = 1$ y $f(0) = 2$.

## Solución

1. Primera integración (de $f''$ a $f'$):

   $$
   f'(x) = \int 12x\,dx = 6x^2 + C_1
   $$

2. Con $f'(0) = 1$: $6(0)^2 + C_1 = 1$, así que $C_1 = 1$ y $f'(x) = 6x^2 + 1$.
3. Segunda integración (de $f'$ a $f$):

   $$
   f(x) = \int \left(6x^2 + 1\right) dx = 2x^3 + x + C_2
   $$

4. Con $f(0) = 2$: $C_2 = 2$.
5. Cada integración introduce una constante; por eso hacen falta dos condiciones.
6. Comprobación: $f''(x) = (6x^2 + 1)' = 12x$, $f'(0) = 1$ y $f(0) = 2$.

**Resultado final:** $f(x) = 2x^3 + x + 2$
