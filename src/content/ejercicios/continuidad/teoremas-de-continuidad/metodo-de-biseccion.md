---
titulo: "Aproximar una raíz por bisección"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Bisección basada en el teorema de Bolzano"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [0.9, 2.1]
  y: [-2, 6]
  curvas:
    - expr: "x^3 - x - 1"
      etiqueta: 'f(x) = x^3 - x - 1'
  regiones:
    - arriba: "6"
      abajo: "-2"
      desde: 1.3125
      hasta: 1.375
      estilo: "secundaria"
  puntos:
    - x: 1
      y: -1
      etiqueta: '(1, −1)'
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
    - x: 1.3247
      y: 0
  descripcion: "f(x) = x³ − x − 1 cambia de signo en [1, 2]; tras varias bisecciones, la raíz queda en la franja (1.3125, 1.375)."
---

## Enunciado

La ecuación $x^3 - x - 1 = 0$ tiene una raíz en $[1, 2]$. Aplica el método de bisección hasta localizarla en un intervalo de longitud menor que $0.1$.

## Solución

1. **Punto de partida**: $f(x) = x^3 - x - 1$ es continua, $f(1) = -1 < 0$ y $f(2) = 5 > 0$. Por Bolzano hay una raíz en $(1, 2)$.
2. **Método**: en cada paso se evalúa el punto medio y se conserva la mitad donde hay cambio de signo.
3. **Iteraciones**:

   | Intervalo | Punto medio $m$ | $f(m)$ | Nuevo intervalo | Longitud |
   | --- | --- | --- | --- | --- |
   | $(1, 2)$ | $1.5$ | $0.875 > 0$ | $(1, 1.5)$ | $0.5$ |
   | $(1, 1.5)$ | $1.25$ | $-0.2969 < 0$ | $(1.25, 1.5)$ | $0.25$ |
   | $(1.25, 1.5)$ | $1.375$ | $0.2246 > 0$ | $(1.25, 1.375)$ | $0.125$ |
   | $(1.25, 1.375)$ | $1.3125$ | $-0.0515 < 0$ | $(1.3125, 1.375)$ | $0.0625$ |

4. **Parada**: la última longitud es $0.0625 < 0.1$.
5. **Aproximación**: cualquier punto del intervalo aproxima la raíz con error menor que $0.07$; redondeando a una cifra decimal, la raíz es $\approx 1.3$.

**Resultado final:** La raíz está en $(1.3125,\ 1.375)$; aproximadamente $1.3$.
