---
titulo: "Contar las raíces reales de una cúbica"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "avanzado"
metodo: "Bolzano en varios intervalos y cota del número de raíces"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-3.5, 3.5]
  y: [-10, 12]
  curvas:
    - expr: "x^3 - 6x + 2"
      etiqueta: 'p(x) = x^3 - 6x + 2'
  puntos:
    - { x: -3, y: -7 }
    - { x: 0, y: 2 }
    - { x: 1, y: -3 }
    - { x: 3, y: 11 }
  descripcion: "La cúbica cruza el eje x tres veces: entre -3 y 0, entre 0 y 1, y entre 1 y 3."
---

## Enunciado

Demuestra que $p(x) = x^3 - 6x + 2$ tiene exactamente tres raíces reales.

## Solución

1. **Estrategia**: probar «al menos tres» con Bolzano y «a lo sumo tres» con el grado.
2. **Tabla de valores** ($p$ es continuo en $\mathbb{R}$):

   | $x$ | $-3$ | $0$ | $1$ | $3$ |
   | --- | --- | --- | --- | --- |
   | $p(x)$ | $-7$ | $2$ | $-3$ | $11$ |
   | Signo | $-$ | $+$ | $-$ | $+$ |

3. **Al menos tres**: hay cambio de signo en $(-3, 0)$, en $(0, 1)$ y en $(1, 3)$. Por Bolzano hay una raíz en cada uno, y como los intervalos son disjuntos, son tres raíces distintas.
4. **A lo sumo tres**: un polinomio de grado $3$ tiene como máximo $3$ raíces reales.
5. **Conclusión**: tiene exactamente tres.

**Resultado final:** $p$ tiene exactamente tres raíces reales, una en cada intervalo $(-3, 0)$, $(0, 1)$ y $(1, 3)$.
