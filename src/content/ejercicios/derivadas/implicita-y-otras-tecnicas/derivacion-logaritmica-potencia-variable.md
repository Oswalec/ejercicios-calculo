---
titulo: "Derivación logarítmica de x elevado a ln x"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "intermedio"
metodo: "Derivación logarítmica"
orden: 6
---

## Enunciado

Deriva $y = x^{\ln x}$, para $x > 0$.

## Solución

1. Base y exponente varían, así que usamos **derivación logarítmica**. Tomamos logaritmo (válido porque $y > 0$) y bajamos el exponente:

   $$
   \ln y = \ln\left(x^{\ln x}\right) = \ln x \cdot \ln x = (\ln x)^2
   $$

2. Derivamos ambos lados respecto de $x$ (a la derecha, cadena con $u = \ln x$):

   $$
   \frac{y'}{y} = 2\ln x \cdot \frac{1}{x}
   $$

3. Despejamos multiplicando por $y = x^{\ln x}$:

   $$
   y' = x^{\ln x} \cdot \frac{2\ln x}{x}
   $$

4. Simplificamos con $\frac{x^{\ln x}}{x} = x^{\ln x - 1}$: $y' = 2x^{\ln x - 1}\ln x$.

**Resultado final:** $y' = \dfrac{2\ln x}{x}\,x^{\ln x} = 2x^{\ln x - 1}\ln x$
