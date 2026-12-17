---
titulo: "Área entre una parábola y una recta oblicua"
tema: "integrales"
seccion: "areas"
dificultad: "basico"
metodo: "Área entre curvas: superior menos inferior"
orden: 3
grafica:
  x: [-2, 3]
  y: [-1, 5]
  curvas:
    - expr: "x + 2"
      etiqueta: 'y = x + 2'
    - expr: "x^2"
      etiqueta: 'y = x^2'
  regiones:
    - arriba: "x + 2"
      abajo: "x^2"
      desde: -1
      hasta: 2
  puntos:
    - x: -1
      y: 1
      etiqueta: '(−1, 1)'
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
  descripcion: "Región sombreada entre la recta y = x + 2 (arriba) y la parábola y = x² (abajo), que se cortan en (−1, 1) y (2, 4)."
---

## Enunciado

Calcula el área de la región encerrada por la parábola $y = x^2$ y la recta $y = x + 2$.

## Solución

1. Puntos de corte: $x^2 = x + 2 \iff x^2 - x - 2 = 0 \iff (x - 2)(x + 1) = 0$, de donde $x = -1$ y $x = 2$.
2. Curva superior: en $x = 0$ (dentro del intervalo), la recta vale $2$ y la parábola $0$. Entonces $x + 2 \ge x^2$ en $[-1, 2]$.
3. Planteamos el área como integral de «superior menos inferior»:

   $$
   A = \int_{-1}^{2} \left(x + 2 - x^2\right) dx
   $$

4. Primitiva y evaluación:

   $$
   A = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-1}^{2} = \left(2 + 4 - \frac{8}{3}\right) - \left(\frac{1}{2} - 2 + \frac{1}{3}\right) = \frac{10}{3} + \frac{7}{6} = \frac{9}{2}
   $$

**Resultado final:** $A = \dfrac{9}{2}$ unidades cuadradas.
