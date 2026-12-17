---
titulo: "Integral de sen² x"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "basico"
metodo: "Identidad de reducción de potencia"
orden: 1
---

## Enunciado

Calcula $\displaystyle \int \operatorname{sen}^2 x\,dx$.

## Solución

1. Estrategia: para potencias **pares** de seno o coseno se usa la reducción de potencia, que sale del coseno del ángulo doble:

   $$
   \operatorname{sen}^2 x = \frac{1 - \cos(2x)}{2}
   $$

2. Sustituimos y sacamos la constante:

   $$
   \int \operatorname{sen}^2 x\,dx = \frac{1}{2}\int \left(1 - \cos(2x)\right) dx
   $$

3. Integramos, usando $\int \cos(2x)\,dx = \frac{\operatorname{sen}(2x)}{2}$ (sustitución $u = 2x$):

   $$
   \frac{1}{2}\left(x - \frac{\operatorname{sen}(2x)}{2}\right) = \frac{x}{2} - \frac{\operatorname{sen}(2x)}{4} + C
   $$

4. Comprobación: $\left(\frac{x}{2} - \frac{\operatorname{sen}(2x)}{4}\right)' = \frac{1 - \cos(2x)}{2} = \operatorname{sen}^2 x$.

**Resultado final:** $\displaystyle \int \operatorname{sen}^2 x\,dx = \frac{x}{2} - \frac{\operatorname{sen}(2x)}{4} + C$
