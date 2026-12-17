---
titulo: "Derivación implícita con una función trigonométrica"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "intermedio"
metodo: "Derivación implícita y regla de la cadena"
orden: 3
---

## Enunciado

Si $\operatorname{sen}(xy) = x$, halla $\dfrac{dy}{dx}$.

## Solución

1. Derivamos ambos lados respecto de $x$, con $y = y(x)$. A la izquierda, regla de la cadena:

   $$
   \frac{d}{dx}\operatorname{sen}(xy) = \cos(xy) \cdot \frac{d}{dx}(xy)
   $$

2. La derivada del argumento $xy$ requiere la regla del producto:

   $$
   \frac{d}{dx}(xy) = 1 \cdot y + x \cdot y' = y + xy'
   $$

3. La ecuación derivada es:

   $$
   \cos(xy)\left(y + xy'\right) = 1
   $$

4. Distribuimos y dejamos solo el término con $y'$ a la izquierda:

   $$
   xy'\cos(xy) = 1 - y\cos(xy)
   $$

5. Despejamos, para $x\cos(xy) \neq 0$:

   $$
   y' = \frac{1 - y\cos(xy)}{x\cos(xy)}
   $$

**Resultado final:** $\dfrac{dy}{dx} = \dfrac{1 - y\cos(xy)}{x\cos(xy)}$
