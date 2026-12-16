---
titulo: "Una tarifa modelada con una función por partes"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "basico"
metodo: "Construcción y evaluación de una función por partes"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [0, 8]
  y: [0, 5]
  curvas:
    - expr: "2"
      etiqueta: 'C(t)'
      desde: 0
      hasta: 3
    - expr: "2 + 0.5(x - 3)"
      estilo: "principal"
      desde: 3
      hasta: 8
  puntos:
    - x: 0
      y: 2
      abierto: true
    - x: 2
      y: 2
      etiqueta: '(2, 2)'
    - x: 5
      y: 3
      etiqueta: '(5, 3)'
  descripcion: "El costo es fijo (S/ 2) durante las primeras 3 horas y luego sube S/ 0.50 por hora."
---

## Enunciado

Un estacionamiento cobra S/ 2 por las primeras 3 horas (o fracción) y S/ 0.50 por cada hora adicional, cobrada de forma proporcional. Escribe el costo $C(t)$ para $t > 0$ horas y calcula $C(2)$ y $C(5)$.

## Solución

1. Hay dos regímenes: hasta $3$ horas el costo es fijo; después se suma $0.50$ por cada hora que excede de $3$.
2. Para $0 < t \le 3$: $C(t) = 2$. Para $t > 3$: las horas adicionales son $t - 3$, así que $C(t) = 2 + 0.5(t - 3)$.
3. $C(2)$: como $2 \le 3$, $C(2) = 2$.
4. $C(5)$: como $5 > 3$, $C(5) = 2 + 0.5(2) = 3$.

**Resultado final:** $C(t) = \begin{cases} 2, & 0 < t \le 3 \\ 2 + 0.5(t - 3), & t > 3 \end{cases}$; $C(2) = 2$ y $C(5) = 3$ soles.
