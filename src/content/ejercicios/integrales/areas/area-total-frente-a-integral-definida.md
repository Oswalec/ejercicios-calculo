---
titulo: "Área total frente a integral definida"
tema: "integrales"
seccion: "areas"
dificultad: "basico"
metodo: "Separar los tramos donde la función cambia de signo"
orden: 2
grafica:
  x: [-0.5, 3.5]
  y: [-5, 6]
  curvas:
    - expr: "x^2 - 4"
      etiqueta: 'y = x^2 - 4'
  regiones:
    - arriba: "x^2 - 4"
      desde: 0
      hasta: 2
      estilo: "secundaria"
    - arriba: "x^2 - 4"
      desde: 2
      hasta: 3
  puntos:
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
  descripcion: "La parábola y = x² − 4 queda bajo el eje x en [0, 2] (región clara) y sobre él en [2, 3] (región oscura); el área total suma ambas regiones."
---

## Enunciado

Calcula el área de la región comprendida entre la curva $y = x^2 - 4$ y el eje $x$ para $0 \le x \le 3$. Compárala con el valor de $\displaystyle \int_{0}^{3} \left(x^2 - 4\right) dx$.

## Solución

1. Signo: $x^2 - 4 = (x - 2)(x + 2)$. En $[0, 2)$ es negativa y en $(2, 3]$ es positiva; cambia de signo en $x = 2$.
2. Donde la función es negativa, el área es la integral de $-(x^2 - 4) = 4 - x^2$:

   $$
   A_1 = \int_{0}^{2} \left(4 - x^2\right) dx = \left[4x - \frac{x^3}{3}\right]_{0}^{2} = 8 - \frac{8}{3} = \frac{16}{3}
   $$

3. Donde es positiva:

   $$
   A_2 = \int_{2}^{3} \left(x^2 - 4\right) dx = \left[\frac{x^3}{3} - 4x\right]_{2}^{3} = (9 - 12) - \left(\frac{8}{3} - 8\right) = -3 + \frac{16}{3} = \frac{7}{3}
   $$

4. Área total: $A = A_1 + A_2 = \frac{16}{3} + \frac{7}{3} = \frac{23}{3}$.
5. En cambio, $\displaystyle \int_{0}^{3} \left(x^2 - 4\right) dx = \left[\frac{x^3}{3} - 4x\right]_{0}^{3} = 9 - 12 = -3 = A_2 - A_1$: la integral resta la parte bajo el eje, no la suma.

**Resultado final:** $A = \dfrac{23}{3}$ unidades cuadradas, mientras que $\displaystyle \int_{0}^{3} \left(x^2 - 4\right) dx = -3$.
