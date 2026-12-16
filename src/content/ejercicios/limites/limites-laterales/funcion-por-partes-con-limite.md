---
titulo: "Límite bilateral de una función por partes que empalma"
tema: "limites"
seccion: "limites-laterales"
dificultad: "basico"
metodo: "Igualdad de límites laterales"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 5]
  y: [-5, 10]
  curvas:
    - expr: "x^2 - 4"
      etiqueta: 'y = x^2 - 4'
      desde: -1
      hasta: 3
    - expr: "2x - 1"
      etiqueta: 'y = 2x - 1'
      desde: 3
      hasta: 5
  puntos:
    - x: 3
      y: 5
      etiqueta: '(3, 5)'
  descripcion: "Los dos tramos llegan a la misma altura en x = 3: x² − 4 → 5 por la izquierda y 2x − 1 → 5 por la derecha; el límite existe y vale 5."
---

## Enunciado

Sea

$$
f(x) = \begin{cases} x^2 - 4, & x < 3 \\ 2x - 1, & x \ge 3 \end{cases}
$$

Determina si existe $\displaystyle \lim_{x \to 3} f(x)$ y, si existe, calcúlalo.

## Solución

1. Por la izquierda ($x < 3$): $\displaystyle \lim_{x \to 3^-} (x^2 - 4) = 9 - 4 = 5$.
2. Por la derecha ($x > 3$): $\displaystyle \lim_{x \to 3^+} (2x - 1) = 6 - 1 = 5$.
3. Los dos límites laterales existen y son iguales a $5$.
4. Por el criterio de los límites laterales, el límite bilateral existe y vale $5$.

**Resultado final:** $\displaystyle \lim_{x \to 3} f(x) = 5$
