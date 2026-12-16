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

1. $f(2) = 2$.
2. Por la derecha: si $2 \le x < 3$, $\lfloor x \rfloor = 2$, así que $\displaystyle \lim_{x \to 2^+} f(x) = 2 = f(2)$. Es continua por la derecha.
3. Por la izquierda: si $1 \le x < 2$, $\lfloor x \rfloor = 1$, así que $\displaystyle \lim_{x \to 2^-} f(x) = 1 \neq f(2)$. No es continua por la izquierda.
4. Como los límites laterales son distintos, el límite bilateral no existe y $f$ no es continua en $2$.

**Resultado final:** $f$ no es continua en $x = 2$; es continua por la derecha pero no por la izquierda.
