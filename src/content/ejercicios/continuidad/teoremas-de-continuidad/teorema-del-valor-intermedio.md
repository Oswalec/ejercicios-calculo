---
titulo: "Teorema del valor intermedio para un valor dado"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Teorema del valor intermedio"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3.5]
  y: [-2, 11]
  curvas:
    - expr: "x^2 + cos(x)"
      etiqueta: 'g(x) = x^2 + \cos x'
    - expr: "2"
      etiqueta: 'y = 2'
      estilo: "referencia"
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 3.1416
      y: 8.8696
      etiqueta: '(π, π² − 1)'
    - x: 1.3264
      y: 2
      etiqueta: 'c'
  descripcion: "g(x) = x² + cos x es continua, vale 1 en x = 0 y π² − 1 en x = π; como 2 está entre esos valores, la gráfica cruza la recta y = 2 en algún c ∈ (0, π)."
---

## Enunciado

Demuestra que existe $c \in (0, \pi)$ tal que $c^2 + \cos c = 2$.

## Solución

1. **Teorema del valor intermedio**: si $f$ es continua en $[a, b]$ y $k$ está entre $f(a)$ y $f(b)$, existe $c \in (a, b)$ con $f(c) = k$.
2. **Continuidad**: $f(x) = x^2 + \cos x$ es suma de funciones continuas, continua en $[0, \pi]$.
3. **Valores en los extremos**:

   $$
   f(0) = 0 + \cos 0 = 1, \qquad f(\pi) = \pi^2 + \cos\pi = \pi^2 - 1 > 8
   $$

   (porque $\pi > 3$).
4. **El valor buscado está en medio**: $1 < 2 < \pi^2 - 1$.
5. **Conclusión**: existe $c \in (0, \pi)$ con $f(c) = 2$, es decir, $c^2 + \cos c = 2$.

**Resultado final:** Existe $c \in (0, \pi)$ con $c^2 + \cos c = 2$.
