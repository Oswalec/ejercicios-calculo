---
titulo: "Longitud de una catenaria"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "intermedio"
metodo: "Cuadrado perfecto con exponenciales"
orden: 6
grafica:
  x: [-1.5, 1.5]
  y: [0, 2.5]
  curvas:
    - expr: "(e^x + e^(-x))/2"
      estilo: "referencia"
    - expr: "(e^x + e^(-x))/2"
      etiqueta: 'y = \tfrac{e^{x} + e^{-x}}{2}'
      estilo: "principal"
      desde: 0
      hasta: 1
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 1
      y: 1.5431
      etiqueta: 'x = 1'
  descripcion: "Catenaria y = (eˣ + e^(−x))/2, la forma de un cable colgante; se mide el tramo entre x = 0 y x = 1."
---

## Enunciado

La curva $y = \dfrac{e^{x} + e^{-x}}{2}$ (catenaria) describe un cable colgante. Calcula la longitud del arco entre $x = 0$ y $x = 1$.

## Solución

1. Derivada: $y' = \frac{e^{x} - e^{-x}}{2}$.
2. Cuadrado: $(y')^2 = \frac{e^{2x} - 2 + e^{-2x}}{4}$. Entonces:

   $$
   1 + (y')^2 = \frac{e^{2x} + 2 + e^{-2x}}{4} = \left(\frac{e^{x} + e^{-x}}{2}\right)^2
   $$

3. Como $e^{x} + e^{-x} > 0$: $\sqrt{1 + (y')^2} = \frac{e^{x} + e^{-x}}{2}$, que es la misma función $y$.
4. Longitud:

   $$
   L = \int_{0}^{1} \frac{e^{x} + e^{-x}}{2}\,dx = \left[\frac{e^{x} - e^{-x}}{2}\right]_{0}^{1} = \frac{e - e^{-1}}{2}
   $$

**Resultado final:** $L = \dfrac{e - e^{-1}}{2} \approx 1.175$ unidades.
