---
titulo: "Potencia de un coseno con ángulo múltiple"
tema: "derivadas"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Regla de la cadena en tres capas"
orden: 5
---

## Enunciado

Deriva $f(x) = \cos^3(2x)$.

## Solución

1. Escribimos la potencia de forma explícita: $f(x) = \left[\cos(2x)\right]^3$. Hay tres capas:

   $$
   \text{cubo: } w^3 \qquad \text{coseno: } w = \cos v \qquad \text{interna: } v = 2x
   $$

2. Derivada de cada capa, de afuera hacia adentro:

   $$
   3\left[\cos(2x)\right]^2, \qquad -\operatorname{sen}(2x), \qquad 2
   $$

3. La regla de la cadena las multiplica:

   $$
   f'(x) = 3\cos^2(2x) \cdot \left(-\operatorname{sen}(2x)\right) \cdot 2 = -6\cos^2(2x)\operatorname{sen}(2x)
   $$

**Resultado final:** $f'(x) = -6\cos^2(2x)\operatorname{sen}(2x)$
