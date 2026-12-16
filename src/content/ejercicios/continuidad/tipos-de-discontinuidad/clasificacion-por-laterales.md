---
titulo: "Clasificación mediante límites laterales con valor absoluto"
tema: "continuidad"
seccion: "tipos-de-discontinuidad"
dificultad: "intermedio"
metodo: "Definición del valor absoluto y límites laterales"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-2, 4]
  y: [-3, 5]
  curvas:
    - expr: "x - 1"
      etiqueta: 'f(x)'
      desde: -2
      hasta: 1
    - expr: "x + 1"
      estilo: "principal"
      desde: 1
      hasta: 4
  puntos:
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
      abierto: true
    - x: 1
      y: 2
      etiqueta: '(1, 2)'
      abierto: true
  descripcion: "Para x < 1 la función es x − 1 y para x > 1 es x + 1: en x = 1 salta de 0 a 2."
---

## Enunciado

Clasifica la discontinuidad en $x = 1$ de

$$
f(x) = \frac{|x - 1|}{x - 1} + x
$$

## Solución

1. $f(1)$ no está definido (el denominador se anula).
2. Por la derecha ($x > 1$): $|x - 1| = x - 1$, así que $f(x) = 1 + x$ y $\displaystyle \lim_{x \to 1^+} f(x) = 2$.
3. Por la izquierda ($x < 1$): $|x - 1| = -(x - 1)$, así que $f(x) = -1 + x$ y $\displaystyle \lim_{x \to 1^-} f(x) = 0$.
4. Los límites laterales son finitos y distintos: discontinuidad **de salto**, de magnitud $2 - 0 = 2$.

**Resultado final:** Discontinuidad de salto en $x = 1$ (límite izquierdo $0$, derecho $2$).
