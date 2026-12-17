---
titulo: "Simplificación de un cociente de funciones"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Factorización y conservación del dominio original"
orden: 9
---

## Enunciado

Sean $f(x) = x^2 - x - 6$ y $g(x) = x^2 - 9$. Simplifica $\left(\dfrac{f}{g}\right)(x)$ e indica su dominio.

## Solución

1. **Dominio primero**: se excluyen los ceros de $g$:

   $$
   x^2 - 9 = 0 \implies x = \pm 3 \implies \operatorname{Dom}\left(\frac{f}{g}\right) = \mathbb{R} \setminus \{-3, 3\}
   $$

2. **Factorizamos** numerador y denominador:

   $$
   \frac{x^2 - x - 6}{x^2 - 9} = \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}
   $$

3. **Cancelamos** $x - 3$, que no es cero en el dominio:

   $$
   \left(\frac{f}{g}\right)(x) = \frac{x + 2}{x + 3}
   $$

4. **El dominio no cambia**: el $3$ sigue excluido aunque la expresión simplificada sí esté definida allí.

**Resultado final:** $\left(\dfrac{f}{g}\right)(x) = \dfrac{x + 2}{x + 3}$, con dominio $\mathbb{R} \setminus \{-3, 3\}$.
