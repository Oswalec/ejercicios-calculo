---
titulo: "Integral definida con el teorema fundamental del cálculo"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "basico"
metodo: "Teorema fundamental del cálculo (regla de Barrow)"
orden: 1
grafica:
  x: [-0.5, 2.5]
  y: [-1, 14]
  curvas:
    - expr: "3x^2 + 1"
      etiqueta: 'y = 3x^2 + 1'
  regiones:
    - arriba: "3x^2 + 1"
      desde: 0
      hasta: 2
  puntos:
    - x: 2
      y: 13
      etiqueta: '(2, 13)'
  descripcion: "La integral es el área sombreada bajo y = 3x² + 1 entre x = 0 y x = 2."
---

## Enunciado

Calcula la siguiente integral definida:

$$
\int_{0}^{2} (3x^2 + 1)\,dx
$$

## Solución

1. Teorema fundamental del cálculo (regla de Barrow): si $F$ es una antiderivada de $f$ en $[a, b]$,

   $$
   \int_{a}^{b} f(x)\,dx = F(b) - F(a) = \Big[F(x)\Big]_{a}^{b}
   $$

2. Antiderivada, con la regla de la potencia:

   $$
   F(x) = \int \left(3x^2 + 1\right) dx = x^3 + x
   $$

   (en una integral definida no hace falta la constante $C$: se cancela al restar).
3. Evaluamos en los límites:

   $$
   F(2) = 2^3 + 2 = 10, \qquad F(0) = 0^3 + 0 = 0
   $$

4. Restamos: $F(2) - F(0) = 10 - 0 = 10$.
5. Como $3x^2 + 1 > 0$, el resultado es el área bajo la curva en $[0, 2]$.

**Resultado final:** $\displaystyle \int_{0}^{2} (3x^2 + 1)\,dx = 10$
