---
titulo: "Rango de una función con valor absoluto"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Propiedad |u| ≥ 0"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-2, 6]
  y: [-0.5, 8]
  curvas:
    - expr: "abs(x - 2) + 3"
      etiqueta: 'f(x) = |x - 2| + 3'
    - expr: "3"
      etiqueta: 'y = 3'
      estilo: "referencia"
  puntos:
    - x: 2
      y: 3
      etiqueta: '(2, 3)'
  descripcion: "La «V» de |x − 2| + 3 tiene su punto más bajo en (2, 3) y sube sin límite: el rango es [3, ∞)."
---

## Enunciado

Halla el rango de

$$
f(x) = |x - 2| + 3
$$

## Solución

1. **Acotamos**: el valor absoluto nunca es negativo, $|x - 2| \ge 0$, así que

   $$
   f(x) = |x - 2| + 3 \ge 3
   $$

2. **El mínimo se alcanza** en $x = 2$: $f(2) = 0 + 3 = 3$ (vértice de la «V»).
3. **Todo $y \ge 3$ se alcanza**: hay que resolver $|x - 2| = y - 3$, que tiene solución porque $y - 3 \ge 0$; por ejemplo,

   $$
   x = 2 + (y - 3) = y - 1
   $$

**Resultado final:** $\operatorname{Ran} f = [3, \infty)$
