---
titulo: "Hallar una función a partir de una suma"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Despeje en la igualdad de funciones"
orden: 10
---

## Enunciado

Se sabe que $(f + g)(x) = x^2 + 5x$ y que $f(x) = 2x - 1$. Halla $g(x)$ y calcula $(f \cdot g)(1)$.

## Solución

1. **Despejamos $g$** de la definición de suma:

   $$
   (f + g)(x) = f(x) + g(x) \implies g(x) = (f + g)(x) - f(x)
   $$

2. **Sustituimos** (con paréntesis en $f$):

   $$
   g(x) = x^2 + 5x - (2x - 1) = x^2 + 3x + 1
   $$

3. **Evaluamos** en $1$: $f(1) = 2 - 1 = 1$ y $g(1) = 1 + 3 + 1 = 5$.
4. **Producto**:

   $$
   (f \cdot g)(1) = f(1) \cdot g(1) = 1 \cdot 5 = 5
   $$

5. **Comprobación**: $f(x) + g(x) = 2x - 1 + x^2 + 3x + 1 = x^2 + 5x$.

**Resultado final:** $g(x) = x^2 + 3x + 1$ y $(f \cdot g)(1) = 5$
