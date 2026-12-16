---
titulo: "La parte fraccionaria es periódica de período 1"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "intermedio"
metodo: "Definición de función periódica y de período fundamental"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-2.5, 3.5]
  y: [-0.5, 1.5]
  curvas:
    - expr: "x + 3"
      etiqueta: 'f(x) = x - \lfloor x \rfloor'
      estilo: "principal"
      desde: -3
      hasta: -2
    - expr: "x + 2"
      estilo: "principal"
      desde: -2
      hasta: -1
    - expr: "x + 1"
      estilo: "principal"
      desde: -1
      hasta: 0
    - expr: "x"
      estilo: "principal"
      desde: 0
      hasta: 1
    - expr: "x - 1"
      estilo: "principal"
      desde: 1
      hasta: 2
    - expr: "x - 2"
      estilo: "principal"
      desde: 2
      hasta: 3
    - expr: "x - 3"
      estilo: "principal"
      desde: 3
      hasta: 4
  puntos:
    - x: -2
      y: 0
    - x: -2
      y: 1
      abierto: true
    - x: -1
      y: 0
    - x: -1
      y: 1
      abierto: true
    - x: 0
      y: 0
    - x: 0
      y: 1
      abierto: true
    - x: 1
      y: 0
    - x: 1
      y: 1
      abierto: true
    - x: 2
      y: 0
    - x: 2
      y: 1
      abierto: true
    - x: 3
      y: 0
    - x: 3
      y: 1
      abierto: true
  descripcion: "x − ⌊x⌋ repite el mismo diente de sierra en cada intervalo [n, n + 1): la gráfica se reproduce al desplazarla 1 unidad."
---

## Enunciado

Sea $f(x) = x - \lfloor x \rfloor$. Demuestra que $f$ es periódica y que su período fundamental es $1$.

## Solución

1. Para todo $x$, si $n = \lfloor x \rfloor$, entonces $n \le x < n + 1$, y sumando $1$, $n + 1 \le x + 1 < n + 2$. Por lo tanto $\lfloor x + 1 \rfloor = \lfloor x \rfloor + 1$.
2. Entonces $f(x + 1) = (x + 1) - \lfloor x + 1 \rfloor = x + 1 - \lfloor x \rfloor - 1 = f(x)$: $f$ es periódica con período $1$.
3. Para ver que es el período fundamental, supongamos que hubiera un período $T$ con $0 < T < 1$. Entonces $f(0 + T) = f(0) = 0$.
4. Pero $\lfloor T \rfloor = 0$, así que $f(T) = T - 0 = T \neq 0$. Es una contradicción, y no hay períodos menores que $1$.

**Resultado final:** $f$ es periódica y su período fundamental es $1$.
