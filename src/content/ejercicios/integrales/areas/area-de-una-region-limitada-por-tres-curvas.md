---
titulo: "Área de una región limitada por tres curvas"
tema: "integrales"
seccion: "areas"
dificultad: "avanzado"
metodo: "División de la región y área entre curvas"
orden: 10
grafica:
  x: [-0.3, 2.6]
  y: [-0.3, 1.6]
  curvas:
    - expr: "x"
      etiqueta: 'y = x'
      desde: -0.3
      hasta: 1.6
    - expr: "x/4"
      etiqueta: 'y = \tfrac{x}{4}'
    - expr: "1/x"
      etiqueta: 'y = \tfrac{1}{x}'
      desde: 0.4
  regiones:
    - arriba: "x"
      abajo: "x/4"
      desde: 0
      hasta: 1
    - arriba: "1/x"
      abajo: "x/4"
      desde: 1
      hasta: 2
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
    - x: 2
      y: 0.5
      etiqueta: '(2, 1/2)'
    - x: 0
      y: 0
  descripcion: "Región limitada por y = x, y = x/4 e y = 1/x (con x > 0): entre las rectas en [0, 1] y entre la hipérbola y la recta y = x/4 en [1, 2]."
---

## Enunciado

Calcula el área de la región del primer cuadrante limitada por las curvas $y = x$, $y = \dfrac{x}{4}$ e $y = \dfrac{1}{x}$.

## Solución

1. Cortes: $x = \frac{x}{4}$ solo en $x = 0$; $x = \frac{1}{x}$ con $x > 0$ en $x = 1$, punto $(1, 1)$; $\frac{1}{x} = \frac{x}{4}$ con $x > 0$ en $x = 2$, punto $\left(2, \frac{1}{2}\right)$.
2. El borde inferior es siempre $y = \frac{x}{4}$, pero el superior cambia en $x = 1$: es $y = x$ en $[0, 1]$ e $y = \frac{1}{x}$ en $[1, 2]$. Dividimos:

   $$
   A = \int_{0}^{1} \left(x - \frac{x}{4}\right) dx + \int_{1}^{2} \left(\frac{1}{x} - \frac{x}{4}\right) dx
   $$

3. Primera integral: $\int_{0}^{1} \frac{3x}{4}\,dx = \left[\frac{3x^2}{8}\right]_{0}^{1} = \frac{3}{8}$.
4. Segunda integral: $\left[\ln x - \frac{x^2}{8}\right]_{1}^{2} = \left(\ln 2 - \frac{1}{2}\right) - \left(0 - \frac{1}{8}\right) = \ln 2 - \frac{3}{8}$.
5. Suma: $A = \frac{3}{8} + \ln 2 - \frac{3}{8} = \ln 2$.

**Resultado final:** $A = \ln 2 \approx 0.693$ unidades cuadradas.
