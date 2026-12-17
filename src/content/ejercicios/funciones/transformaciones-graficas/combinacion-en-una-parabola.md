---
titulo: "Combinación de transformaciones en una parábola"
tema: "funciones"
seccion: "transformaciones-graficas"
dificultad: "intermedio"
metodo: "Combinación de transformaciones en orden"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-4, 3]
  y: [-5, 5]
  curvas:
    - expr: "x^2"
      etiqueta: 'f(x) = x^2'
      estilo: "referencia"
    - expr: "-2(x + 1)^2 + 3"
      etiqueta: 'g(x) = -2(x + 1)^2 + 3'
  puntos:
    - { x: -1, y: 3, etiqueta: "(−1, 3)" }
  descripcion: "g es una parábola que abre hacia abajo, más estrecha que f, con vértice en (-1, 3)."
---

## Enunciado

Describe cómo se obtiene la gráfica de $g(x) = -2(x + 1)^2 + 3$ a partir de $f(x) = x^2$. Indica su vértice, su orientación y su rango.

## Solución

1. **Tabla de referencia** de transformaciones:

   | Forma | Efecto sobre la gráfica de $f$ |
   | --- | --- |
   | $f(x) + k$ | sube $k$ unidades |
   | $f(x - h)$ | se mueve $h$ unidades a la derecha |
   | $-f(x)$ | se refleja en el eje $x$ |
   | $f(-x)$ | se refleja en el eje $y$ |
   | $a f(x)$, $a > 1$ | se estira verticalmente |
   | $f(bx)$, $b > 1$ | se comprime horizontalmente |

2. **Aplicamos en orden**, construyendo $g$ desde $x^2$:

   | Paso | Expresión | Transformación |
   | --- | --- | --- |
   | 1 | $(x + 1)^2$ | $1$ unidad a la **izquierda** |
   | 2 | $2(x + 1)^2$ | estiramiento vertical $\times 2$ |
   | 3 | $-2(x + 1)^2$ | reflexión en el eje $x$ |
   | 4 | $-2(x + 1)^2 + 3$ | $3$ unidades **arriba** |

3. **Vértice**: las traslaciones lo llevan de $(0, 0)$ a $(-1, 3)$.
4. **Orientación y rango**: por la reflexión abre hacia abajo, así que $g(x) \le 3$ y el rango es $(-\infty, 3]$.

**Resultado final:** Izquierda $1$, estiramiento $\times 2$, reflexión en el eje $x$ y arriba $3$; vértice $(-1, 3)$, abre hacia abajo, rango $(-\infty, 3]$.
