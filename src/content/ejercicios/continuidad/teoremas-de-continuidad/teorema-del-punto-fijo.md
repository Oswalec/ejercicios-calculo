---
titulo: "Existencia de un punto fijo"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "avanzado"
metodo: "Teorema de Bolzano aplicado a g(x) = f(x) − x"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-0.2, 1.4]
  y: [-0.1, 1.1]
  curvas:
    - expr: "0.5 + 0.4cos(3x)"
      etiqueta: 'y = f(x)\ \text{(ejemplo)}'
      estilo: "principal"
      desde: 0
      hasta: 1
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
      desde: 0
      hasta: 1
  segmentos:
    - de: [0, 1]
      a: [1, 1]
      estilo: "referencia"
    - de: [1, 0]
      a: [1, 1]
      estilo: "referencia"
  puntos:
    - x: 0.5128
      y: 0.5128
      etiqueta: 'f(c) = c'
  descripcion: "Ejemplo: una función continua de [0, 1] en [0, 1] va de un lado al otro del cuadrado y por eso cruza la diagonal y = x; el cruce es un punto fijo f(c) = c."
---

## Enunciado

Sea $f\colon [0, 1] \to [0, 1]$ continua. Demuestra que existe $c \in [0, 1]$ tal que $f(c) = c$ (un punto fijo).

## Solución

1. **Idea**: un punto fijo ($f(c) = c$) es un cero de la función diferencia

   $$
   g(x) = f(x) - x
   $$

   que es continua en $[0, 1]$ por ser diferencia de continuas.
2. **Signos en los extremos**, usando que $f(x) \in [0, 1]$:

   $$
   g(0) = f(0) - 0 \ge 0, \qquad g(1) = f(1) - 1 \le 0
   $$

3. **Caso de igualdad**: si $g(0) = 0$ o $g(1) = 0$, el punto fijo es $c = 0$ o $c = 1$.
4. **Caso estricto**: si $g(0) > 0$ y $g(1) < 0$, por Bolzano existe $c \in (0, 1)$ con $g(c) = 0$, es decir, $f(c) = c$.
5. **Ejemplo**: $f(x) = \cos x$ lleva $[0, 1]$ en $[\cos 1, 1] \subset [0, 1]$, así que existe $c$ con $\cos c = c$ (es $c \approx 0.739$). Geométricamente, la gráfica de $f$ corta a la recta $y = x$.

**Resultado final:** Toda función continua de $[0, 1]$ en $[0, 1]$ tiene al menos un punto fijo.
