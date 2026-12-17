---
titulo: "Área integrando respecto de y"
tema: "integrales"
seccion: "areas"
dificultad: "intermedio"
metodo: "Franjas horizontales: derecha menos izquierda"
orden: 5
grafica:
  x: [-0.5, 5]
  y: [-2, 3]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'x = y^2'
      desde: 0
    - expr: "-sqrt(x)"
      estilo: "principal"
      desde: 0
    - expr: "x - 2"
      etiqueta: 'x = y + 2'
  regiones:
    - arriba: "sqrt(x)"
      abajo: "-sqrt(x)"
      desde: 0
      hasta: 1
    - arriba: "sqrt(x)"
      abajo: "x - 2"
      desde: 1
      hasta: 4
  puntos:
    - x: 1
      y: -1
      etiqueta: '(1, −1)'
    - x: 4
      y: 2
      etiqueta: '(4, 2)'
  descripcion: "Región entre la parábola x = y² y la recta x = y + 2, que se cortan en (1, −1) y (4, 2). Con franjas verticales habría que dividir la región en x = 1; con franjas horizontales basta una integral."
---

## Enunciado

Calcula el área de la región limitada por la parábola $x = y^2$ y la recta $x = y + 2$.

## Solución

1. Ambas curvas están dadas como $x$ en función de $y$, así que conviene integrar respecto de $y$ con franjas horizontales.
2. Corte: $y^2 = y + 2 \iff y^2 - y - 2 = 0 \iff (y - 2)(y + 1) = 0$, de donde $y = -1$ e $y = 2$. Los puntos son $(1, -1)$ y $(4, 2)$.
3. Curva de la derecha: en $y = 0$, la recta da $x = 2$ y la parábola $x = 0$. Entonces $y + 2 \ge y^2$ en $[-1, 2]$.
4. Área como «derecha menos izquierda»:

   $$
   A = \int_{-1}^{2} \left(y + 2 - y^2\right) dy = \left[\frac{y^2}{2} + 2y - \frac{y^3}{3}\right]_{-1}^{2} = \frac{10}{3} + \frac{7}{6} = \frac{9}{2}
   $$

5. Integrando respecto de $x$ habría que dividir en $x = 1$, porque el borde inferior cambia de $y = -\sqrt{x}$ a $y = x - 2$; el resultado sería el mismo.

**Resultado final:** $A = \dfrac{9}{2}$ unidades cuadradas.
