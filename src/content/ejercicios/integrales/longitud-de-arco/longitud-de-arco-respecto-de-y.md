---
titulo: "Longitud de arco de una curva x = g(y)"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "intermedio"
metodo: "Longitud de arco integrando respecto de y"
orden: 7
grafica:
  x: [0, 3]
  y: [0.5, 2.3]
  curvas:
    - expr: "x"
      exprX: "x^4/8 + 1/(4x^2)"
      etiqueta: 'x = \tfrac{y^4}{8} + \tfrac{1}{4y^2}'
      desde: 1
      hasta: 2
  puntos:
    - x: 0.375
      y: 1
      etiqueta: 'y = 1'
    - x: 2.0625
      y: 2
      etiqueta: 'y = 2'
  descripcion: "Arco de la curva x = y⁴/8 + 1/(4y²) entre y = 1 e y = 2; la curva está dada como x en función de y."
---

## Enunciado

Calcula la longitud del arco de la curva $x = \dfrac{y^4}{8} + \dfrac{1}{4y^2}$ entre $y = 1$ e $y = 2$.

## Solución

1. Para $x = g(y)$: $L = \int_{c}^{d} \sqrt{1 + \left[g'(y)\right]^2}\,dy$. Derivada: $g'(y) = \frac{y^3}{2} - \frac{1}{2y^3}$.
2. Cuadrado: $\left[g'(y)\right]^2 = \frac{y^6}{4} - \frac{1}{2} + \frac{1}{4y^6}$. Entonces:

   $$
   1 + \left[g'(y)\right]^2 = \frac{y^6}{4} + \frac{1}{2} + \frac{1}{4y^6} = \left(\frac{y^3}{2} + \frac{1}{2y^3}\right)^2
   $$

3. Para $y > 0$, la raíz es $\frac{y^3}{2} + \frac{1}{2y^3}$.
4. Longitud:

   $$
   L = \int_{1}^{2} \left(\frac{y^3}{2} + \frac{1}{2y^3}\right) dy = \left[\frac{y^4}{8} - \frac{1}{4y^2}\right]_{1}^{2} = \left(2 - \frac{1}{16}\right) - \left(\frac{1}{8} - \frac{1}{4}\right) = \frac{31}{16} + \frac{1}{8} = \frac{33}{16}
   $$

**Resultado final:** $L = \dfrac{33}{16}$ unidades.
