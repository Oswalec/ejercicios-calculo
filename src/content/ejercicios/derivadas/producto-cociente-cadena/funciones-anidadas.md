---
titulo: "Regla de la cadena con funciones anidadas"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "intermedio"
metodo: "Regla de la cadena aplicada dos veces"
orden: 8
---

## Enunciado

Deriva

$$
f(x) = \left[(2x + 1)^2 + 1\right]^3
$$

## Solución

1. Hay tres capas. Las nombramos de afuera hacia adentro:

   $$
   \text{externa: } w^3 \qquad \text{intermedia: } w = v^2 + 1 \qquad \text{interna: } v = 2x + 1
   $$

2. La regla de la cadena multiplica las derivadas de todas las capas:

   $$
   \frac{df}{dx} = \frac{df}{dw} \cdot \frac{dw}{dv} \cdot \frac{dv}{dx}
   $$

3. Derivada de cada capa:

   $$
   \frac{df}{dw} = 3w^2 = 3\left[(2x + 1)^2 + 1\right]^2, \qquad \frac{dw}{dv} = 2v = 2(2x + 1), \qquad \frac{dv}{dx} = 2
   $$

4. Multiplicamos y juntamos las constantes ($3 \cdot 2 \cdot 2 = 12$):

   $$
   f'(x) = 12(2x + 1)\left[(2x + 1)^2 + 1\right]^2
   $$

**Resultado final:** $f'(x) = 12(2x + 1)\left[(2x + 1)^2 + 1\right]^2$
