---
titulo: "La función escalonada máximo entero"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "basico"
metodo: "Definición del máximo entero"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-3.5, 4]
  y: [-4, 4]
  curvas:
    - expr: "-3"
      etiqueta: 'f(x) = \lfloor x \rfloor'
      estilo: "principal"
      desde: -3
      hasta: -2
    - expr: "-2"
      estilo: "principal"
      desde: -2
      hasta: -1
    - expr: "-1"
      estilo: "principal"
      desde: -1
      hasta: 0
    - expr: "0"
      estilo: "principal"
      desde: 0
      hasta: 1
    - expr: "1"
      estilo: "principal"
      desde: 1
      hasta: 2
    - expr: "2"
      estilo: "principal"
      desde: 2
      hasta: 3
    - expr: "3"
      estilo: "principal"
      desde: 3
      hasta: 4
  puntos:
    - x: -3
      y: -3
    - x: -2
      y: -3
      abierto: true
    - x: -2
      y: -2
    - x: -1
      y: -2
      abierto: true
    - x: -1
      y: -1
    - x: 0
      y: -1
      abierto: true
    - x: 0
      y: 0
    - x: 1
      y: 0
      abierto: true
    - x: 1
      y: 1
    - x: 2
      y: 1
      abierto: true
    - x: 2
      y: 2
    - x: 3
      y: 2
      abierto: true
    - x: 3
      y: 3
    - x: 4
      y: 3
      abierto: true
  descripcion: "⌊x⌋ es una escalera: en [0, 1) vale 0, en [1, 2) vale 1 y en [2, 3) vale 2; cada escalón incluye su extremo izquierdo y no el derecho."
---

## Enunciado

Sea $f(x) = \lfloor x \rfloor$, el máximo entero menor o igual que $x$. Calcula $f(2.7)$, $f(5)$, $f(-2.3)$ y $f(-0.5)$, y describe la gráfica en $[0, 3)$.

## Solución

1. $\lfloor x \rfloor$ es el único entero $n$ tal que $n \le x < n + 1$.
2. $f(2.7) = 2$, porque $2 \le 2.7 < 3$, y $f(5) = 5$, porque $5$ ya es entero.
3. Con negativos hay que tener cuidado: $f(-2.3) = -3$, porque $-3 \le -2.3 < -2$, y $f(-0.5) = -1$, porque $-1 \le -0.5 < 0$.
4. En $[0, 3)$: $f(x) = 0$ en $[0, 1)$, $f(x) = 1$ en $[1, 2)$ y $f(x) = 2$ en $[2, 3)$. La gráfica son tres escalones horizontales, cada uno con el extremo izquierdo incluido (punto lleno) y el derecho excluido (punto vacío).

**Resultado final:** $f(2.7) = 2$, $f(5) = 5$, $f(-2.3) = -3$, $f(-0.5) = -1$.
