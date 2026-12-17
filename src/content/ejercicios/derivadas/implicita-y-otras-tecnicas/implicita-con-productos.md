---
titulo: "Derivación implícita con productos"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "intermedio"
metodo: "Derivación implícita y regla del producto"
orden: 2
---

## Enunciado

Si $x^2y + xy^2 = 6$, halla $\dfrac{dy}{dx}$ en el punto $(1, 2)$.

## Solución

1. Comprobamos que el punto está en la curva: $1^2 \cdot 2 + 1 \cdot 2^2 = 2 + 4 = 6$.
2. Derivamos ambos lados respecto de $x$, con $y = y(x)$. Cada término es un producto:

   $$
   \begin{aligned}
   \frac{d}{dx}\left(x^2y\right) &= 2xy + x^2y' \\
   \frac{d}{dx}\left(xy^2\right) &= y^2 + x \cdot 2yy'
   \end{aligned}
   $$

3. La ecuación derivada es:

   $$
   2xy + x^2y' + y^2 + 2xyy' = 0
   $$

4. Agrupamos los términos con $y'$ a un lado y despejamos:

   $$
   y'\left(x^2 + 2xy\right) = -\left(2xy + y^2\right) \implies y' = -\frac{2xy + y^2}{x^2 + 2xy}
   $$

5. Evaluamos en $(1, 2)$:

   $$
   y' = -\frac{2(1)(2) + 2^2}{1^2 + 2(1)(2)} = -\frac{8}{5}
   $$

**Resultado final:** $\dfrac{dy}{dx}\Big|_{(1, 2)} = -\dfrac{8}{5}$
