---
titulo: "Continuidad lateral del máximo entero"
tema: "continuidad"
seccion: "conceptos-de-continuidad"
dificultad: "intermedio"
metodo: "Definición de continuidad por la izquierda y por la derecha"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-1.5, 4.5]
  y: [-2, 4]
  curvas:
    - expr: "-1"
      etiqueta: 'f(x) = \lfloor x \rfloor'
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
  descripcion: "⌊x⌋ es una escalera: cada escalón incluye su extremo izquierdo (punto lleno) y no el derecho (hueco). En x = 2 la función salta de 1 a 2."
---

## Enunciado

Sea $f(x) = \lfloor x \rfloor$. ¿Es continua en $x = 2$? ¿Es continua por la izquierda o por la derecha?

## Solución

1. **Valor**: $f(2) = \lfloor 2 \rfloor = 2$.
2. **Fórmula a cada lado** de $2$:

   | Lado | Intervalo | $\lfloor x \rfloor$ | Límite | ¿Coincide con $f(2)$? |
   | --- | --- | --- | --- | --- |
   | derecha | $2 \le x < 3$ | $2$ | $2$ | sí |
   | izquierda | $1 \le x < 2$ | $1$ | $1$ | no |

3. **Continuidad lateral**: es continua por la derecha, pero no por la izquierda.
4. **Continuidad**: los laterales son distintos, así que el límite no existe y $f$ no es continua en $2$ (discontinuidad de salto).

**Resultado final:** $f$ no es continua en $x = 2$; es continua por la derecha pero no por la izquierda.
