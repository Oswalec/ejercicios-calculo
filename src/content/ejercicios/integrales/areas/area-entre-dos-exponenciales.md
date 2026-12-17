---
titulo: "Área entre dos exponenciales"
tema: "integrales"
seccion: "areas"
dificultad: "intermedio"
metodo: "Área entre curvas exponenciales"
orden: 8
grafica:
  x: [-0.5, 1.5]
  y: [-0.5, 3]
  curvas:
    - expr: "e^x"
      etiqueta: 'y = e^{x}'
    - expr: "e^(-x)"
      etiqueta: 'y = e^{-x}'
  regiones:
    - arriba: "e^x"
      abajo: "e^(-x)"
      desde: 0
      hasta: 1
  segmentos:
    - de: [1, 0]
      a: [1, 2.9]
      estilo: "referencia"
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
  descripcion: "Región sombreada entre y = eˣ (arriba) e y = e^(−x) (abajo), desde su corte en (0, 1) hasta la recta x = 1."
---

## Enunciado

Calcula el área de la región limitada por las curvas $y = e^{x}$, $y = e^{-x}$ y la recta $x = 1$.

## Solución

1. Corte: $e^{x} = e^{-x} \iff e^{2x} = 1 \iff x = 0$. La región va de $x = 0$ a $x = 1$.
2. Curva superior: para $x > 0$, $e^{x} > 1 > e^{-x}$.
3. Área:

   $$
   A = \int_{0}^{1} \left(e^{x} - e^{-x}\right) dx = \left[e^{x} + e^{-x}\right]_{0}^{1}
   $$

4. Evaluamos: $\left(e + e^{-1}\right) - (1 + 1) = e + \frac{1}{e} - 2$.

**Resultado final:** $A = e + \dfrac{1}{e} - 2 \approx 1.086$ unidades cuadradas.
