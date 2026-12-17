---
titulo: "Parámetro para que exista el límite bilateral"
tema: "limites"
seccion: "limites-laterales"
dificultad: "intermedio"
metodo: "Igualación de límites laterales"
orden: 8
---

## Enunciado

Halla el valor de $a$ para que exista $\displaystyle \lim_{x \to 1} f(x)$, donde

$$
f(x) = \begin{cases} ax + 3, & x < 1 \\ 2x^2 - a, & x > 1 \end{cases}
$$

y calcula el valor del límite.

## Solución

1. **Criterio**: el límite existe si y solo si los laterales existen y son iguales.
2. **Laterales** en función de $a$:

   $$
   \lim_{x \to 1^-} (ax + 3) = a + 3, \qquad \lim_{x \to 1^+} \left(2x^2 - a\right) = 2 - a
   $$

3. **Igualamos** y despejamos:

   $$
   a + 3 = 2 - a \implies 2a = -1 \implies a = -\frac{1}{2}
   $$

4. **Valor del límite**, con cada fórmula (deben coincidir):

   $$
   -\frac{1}{2} + 3 = \frac{5}{2}, \qquad 2 - \left(-\frac{1}{2}\right) = \frac{5}{2}
   $$

**Resultado final:** $a = -\dfrac{1}{2}$ y $\displaystyle \lim_{x \to 1} f(x) = \dfrac{5}{2}$
