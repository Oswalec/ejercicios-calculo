---
titulo: "Sumas inferior y superior con cuatro rectángulos"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "intermedio"
metodo: "Sumas inferior y superior de una función creciente"
orden: 4
grafica:
  x: [-0.25, 2.5]
  y: [-0.5, 4.5]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: 0
      hasta: 2.2
  regiones:
    - arriba: "0.25"
      desde: 0
      hasta: 0.5
      estilo: "secundaria"
    - arriba: "1"
      desde: 0.5
      hasta: 1
      estilo: "secundaria"
    - arriba: "2.25"
      desde: 1
      hasta: 1.5
      estilo: "secundaria"
    - arriba: "4"
      desde: 1.5
      hasta: 2
      estilo: "secundaria"
    - arriba: "0.25"
      desde: 0.5
      hasta: 1
    - arriba: "1"
      desde: 1
      hasta: 1.5
    - arriba: "2.25"
      desde: 1.5
      hasta: 2
  segmentos:
    - de: [0.5, 0]
      a: [0.5, 1]
      estilo: "referencia"
    - de: [1, 0]
      a: [1, 2.25]
      estilo: "referencia"
    - de: [1.5, 0]
      a: [1.5, 4]
      estilo: "referencia"
    - de: [2, 0]
      a: [2, 4]
      estilo: "referencia"
  descripcion: "Con n = 4, los rectángulos de la suma superior (claros) cubren la región bajo y = x², y los de la suma inferior (oscuros) quedan dentro de ella; el área exacta está entre ambas sumas."
---

## Enunciado

Para $f(x) = x^2$ en $[0, 2]$ con $n = 4$ subintervalos iguales, calcula la suma inferior y la superior, y compáralas con el valor exacto de la integral.

## Solución

1. Partición: $\Delta x = \frac{2 - 0}{4} = 0.5$, con puntos $0,\ 0.5,\ 1,\ 1.5,\ 2$.
2. Como $f(x) = x^2$ es creciente en $[0, 2]$, en cada subintervalo el **mínimo** está en el extremo izquierdo y el **máximo** en el derecho.
3. Suma inferior (alturas mínimas $f(0), f(0.5), f(1), f(1.5)$):

   $$
   s_4 = 0.5\left(0 + 0.25 + 1 + 2.25\right) = 0.5 \cdot 3.5 = 1.75
   $$

4. Suma superior (alturas máximas $f(0.5), f(1), f(1.5), f(2)$):

   $$
   S_4 = 0.5\left(0.25 + 1 + 2.25 + 4\right) = 0.5 \cdot 7.5 = 3.75
   $$

5. Valor exacto: $\int_{0}^{2} x^2\,dx = \frac{8}{3} \approx 2.667$, que queda entre ambas:

   $$
   1.75 \le \int_{0}^{2} x^2\,dx \le 3.75
   $$

6. Al aumentar $n$, las dos sumas se acercan al valor exacto.

**Resultado final:** Suma inferior $1.75$ y suma superior $3.75$; el valor exacto, $\dfrac{8}{3}$, está entre ellas.
