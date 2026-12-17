---
titulo: "Escribir la ecuación a partir de las transformaciones"
tema: "funciones"
seccion: "transformaciones-graficas"
dificultad: "intermedio"
metodo: "Composición de transformaciones sobre |x|"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-9, 5]
  y: [-3, 7]
  curvas:
    - expr: "abs(x)"
      etiqueta: 'f(x) = |x|'
      estilo: "referencia"
    - expr: "-abs(x + 2) + 5"
      etiqueta: 'g(x) = -|x + 2| + 5'
  puntos:
    - { x: -2, y: 5, etiqueta: "(−2, 5)" }
    - { x: -7, y: 0, etiqueta: "(−7, 0)" }
    - { x: 3, y: 0, etiqueta: "(3, 0)" }
  descripcion: "g es una V invertida con vértice en (-2, 5) que corta al eje x en (-7, 0) y (3, 0)."
---

## Enunciado

La gráfica de $f(x) = |x|$ se traslada $2$ unidades a la izquierda, se refleja respecto del eje $x$ y se traslada $5$ unidades hacia arriba. Escribe la nueva función $g$, su vértice y sus intersecciones con el eje $x$.

## Solución

1. **Construimos $g$** aplicando cada transformación a $|x|$:

   | Paso | Transformación | Expresión |
   | --- | --- | --- |
   | 1 | $2$ a la izquierda: $x \to x + 2$ | $\lvert x + 2 \rvert$ |
   | 2 | reflexión en el eje $x$ | $-\lvert x + 2 \rvert$ |
   | 3 | $5$ hacia arriba | $-\lvert x + 2 \rvert + 5$ |

2. **Vértice**: pasa de $(0, 0)$ a $(-2, 5)$. La gráfica es una «V» invertida, con máximo $5$.
3. **Cortes con el eje $x$**: resolvemos $g(x) = 0$:

   $$
   -|x + 2| + 5 = 0 \implies |x + 2| = 5
   $$

4. **Dos casos** del valor absoluto:

   $$
   x + 2 = 5 \implies x = 3, \qquad x + 2 = -5 \implies x = -7
   $$

**Resultado final:** $g(x) = -|x + 2| + 5$, con vértice $(-2, 5)$; corta al eje $x$ en $(-7, 0)$ y $(3, 0)$.
