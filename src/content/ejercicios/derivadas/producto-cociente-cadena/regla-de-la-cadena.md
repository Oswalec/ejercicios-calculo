---
titulo: "Regla de la cadena con una potencia"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla de la cadena"
orden: 3
---

## Enunciado

Deriva la siguiente función:

$$
f(x) = (3x^2 - 1)^4
$$

## Solución

1. $f$ es una composición: una potencia aplicada a un polinomio. Regla de la cadena:

   $$
   \frac{d}{dx}\Big[g\big(u(x)\big)\Big] = g'\big(u(x)\big) \cdot u'(x)
   $$

2. Separamos las capas:

   $$
   \text{externa: } g(u) = u^4 \qquad \text{interna: } u(x) = 3x^2 - 1
   $$

3. Derivamos cada una:

   $$
   g'(u) = 4u^3, \qquad u'(x) = 6x
   $$

4. Multiplicamos, dejando la interna sin tocar dentro de $g'$:

   $$
   f'(x) = 4\left(3x^2 - 1\right)^3 \cdot 6x = 24x\left(3x^2 - 1\right)^3
   $$

**Resultado final:** $f'(x) = 24x(3x^2 - 1)^3$
