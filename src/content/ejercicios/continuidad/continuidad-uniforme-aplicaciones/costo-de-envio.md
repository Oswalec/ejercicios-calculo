---
titulo: "Aplicación: continuidad de una tarifa de envío"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "basico"
metodo: "Continuidad en el punto de cambio de tarifa"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-0.5, 10.5]
  y: [-1, 25]
  curvas:
    - expr: "10"
      etiqueta: 'C(x)'
      desde: 0
      hasta: 5
    - expr: "10 + 2(x - 5)"
      estilo: "principal"
      desde: 5
      hasta: 10
    - expr: "12 + 2(x - 5)"
      etiqueta: '\text{alternativa}'
      estilo: "referencia"
      desde: 5
      hasta: 10
  puntos:
    - x: 5
      y: 10
      etiqueta: '(5, 10)'
    - x: 5
      y: 12
      abierto: true
  descripcion: "La tarifa dada (verde) vale 10 hasta 5 kg y luego sube sin saltos; la alternativa 12 + 2(x − 5) (punteada) arrancaría en 12, con un salto de S/ 2."
---

## Enunciado

Una empresa cobra por enviar un paquete de $x$ kg:

$$
C(x) = \begin{cases} 10, & 0 < x \le 5 \\ 10 + 2(x - 5), & x > 5 \end{cases}
$$

(en soles). ¿Es continua la tarifa en $x = 5$? ¿Y si el segundo tramo fuera $12 + 2(x - 5)$?

## Solución

1. **Continuidad en el punto de cambio** $a$: hay que comprobar que coinciden el valor, el límite por la izquierda y el límite por la derecha.
2. **Tarifa dada** en $x = 5$:

   | | Valor |
   | --- | --- |
   | $C(5)$ | $10$ |
   | Límite por la izquierda | $10$ |
   | Límite por la derecha | $10 + 2(0) = 10$ |

   Los tres coinciden: es continua. Un paquete de $5.01$ kg cuesta casi lo mismo que uno de $5$ kg.
3. **Tarifa alternativa**: con $12 + 2(x - 5)$ el límite por la derecha sería $12 \neq 10$: un salto de S/ 2.
4. **Consecuencia práctica**: con la tarifa alternativa, $5$ kg cuestan S/ 10 y $5.01$ kg cuestan S/ 12.02. La tarifa discontinua penaliza pasarse un poco del límite.

**Resultado final:** La tarifa dada es continua en $x = 5$; con $12 + 2(x - 5)$ tendría un salto de S/ 2.
