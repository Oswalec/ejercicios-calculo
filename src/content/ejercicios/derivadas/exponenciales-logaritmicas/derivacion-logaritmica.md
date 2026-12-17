---
titulo: "Derivación logarítmica de un producto y cociente"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "avanzado"
metodo: "Derivación logarítmica"
orden: 9
---

## Enunciado

Deriva, para $x > 1$:

$$
f(x) = \frac{(x^2 + 1)^3\sqrt{x - 1}}{(x + 2)^4}
$$

## Solución

1. Derivar con producto y cociente sería muy largo. Usamos **derivación logarítmica**: para $x > 1$ todos los factores son positivos y podemos tomar logaritmo.
2. Las propiedades del logaritmo convierten productos, cocientes y potencias en sumas:

   $$
   \ln f(x) = 3\ln\left(x^2 + 1\right) + \frac{1}{2}\ln(x - 1) - 4\ln(x + 2)
   $$

3. Derivamos ambos lados; cada término con $\frac{d}{dx}\ln u = \frac{u'}{u}$:

   $$
   \frac{f'(x)}{f(x)} = 3 \cdot \frac{2x}{x^2 + 1} + \frac{1}{2} \cdot \frac{1}{x - 1} - 4 \cdot \frac{1}{x + 2} = \frac{6x}{x^2 + 1} + \frac{1}{2(x - 1)} - \frac{4}{x + 2}
   $$

4. Despejamos $f'(x)$ multiplicando por $f(x)$, la función original.

**Resultado final:** $f'(x) = \dfrac{(x^2 + 1)^3\sqrt{x - 1}}{(x + 2)^4}\left[\dfrac{6x}{x^2 + 1} + \dfrac{1}{2(x - 1)} - \dfrac{4}{x + 2}\right]$
