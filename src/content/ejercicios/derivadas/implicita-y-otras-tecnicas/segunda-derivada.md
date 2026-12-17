---
titulo: "Cálculo de una segunda derivada"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "basico"
metodo: "Derivación sucesiva"
orden: 7
---

## Enunciado

Halla $f''(x)$ si $f(x) = x^4 - 3x^2 + e^{2x}$.

## Solución

1. La segunda derivada es la derivada de la primera derivada: $f'' = \left(f'\right)'$.
2. **Primera derivada**, con la regla de la potencia y la cadena en $e^{2x}$:

   $$
   f'(x) = 4x^3 - 6x + 2e^{2x}
   $$

3. **Segunda derivada**, derivando de nuevo término a término:

   $$
   f''(x) = 12x^2 - 6 + 2e^{2x} \cdot 2 = 12x^2 - 6 + 4e^{2x}
   $$

**Resultado final:** $f''(x) = 12x^2 - 6 + 4e^{2x}$
