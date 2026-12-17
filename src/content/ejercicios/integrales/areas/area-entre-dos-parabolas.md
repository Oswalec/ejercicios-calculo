---
titulo: "Área entre dos parábolas opuestas"
tema: "integrales"
seccion: "areas"
dificultad: "intermedio"
metodo: "Área entre curvas y simetría par"
orden: 4
grafica:
  x: [-3, 3]
  y: [-1, 9]
  curvas:
    - expr: "8 - x^2"
      etiqueta: 'y = 8 - x^2'
    - expr: "x^2"
      etiqueta: 'y = x^2'
  regiones:
    - arriba: "8 - x^2"
      abajo: "x^2"
      desde: -2
      hasta: 2
  puntos:
    - x: -2
      y: 4
      etiqueta: '(−2, 4)'
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
  descripcion: "Región sombreada entre las parábolas y = 8 − x² (arriba) e y = x² (abajo), que se cortan en (−2, 4) y (2, 4)."
---

## Enunciado

Calcula el área de la región limitada por las parábolas $y = x^2$ e $y = 8 - x^2$.

## Solución

1. Corte: $x^2 = 8 - x^2 \iff 2x^2 = 8 \iff x = \pm 2$.
2. Curva superior: en $x = 0$, $8 - x^2 = 8 > 0 = x^2$. Así, $8 - x^2 \ge x^2$ en $[-2, 2]$.
3. Área:

   $$
   A = \int_{-2}^{2} \left[\left(8 - x^2\right) - x^2\right] dx = \int_{-2}^{2} \left(8 - 2x^2\right) dx
   $$

4. El integrando es par, así que $A = 2\int_{0}^{2} \left(8 - 2x^2\right) dx = 2\left[8x - \frac{2x^3}{3}\right]_{0}^{2} = 2\left(16 - \frac{16}{3}\right) = \frac{64}{3}$.

**Resultado final:** $A = \dfrac{64}{3}$ unidades cuadradas.
