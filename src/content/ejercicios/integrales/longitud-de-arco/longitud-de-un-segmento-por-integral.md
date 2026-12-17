---
titulo: "Longitud de un segmento calculada por integral"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "basico"
metodo: "Fórmula de longitud de arco y comprobación con la distancia"
orden: 1
grafica:
  x: [-0.5, 3.5]
  y: [-1, 8]
  curvas:
    - expr: "2x + 1"
      estilo: "referencia"
    - expr: "2x + 1"
      etiqueta: 'y = 2x + 1'
      estilo: "principal"
      desde: 0
      hasta: 3
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 3
      y: 7
      etiqueta: '(3, 7)'
  descripcion: "Tramo de la recta y = 2x + 1 entre (0, 1) y (3, 7)."
---

## Enunciado

Calcula con la fórmula de longitud de arco la longitud de la recta $y = 2x + 1$ entre $x = 0$ y $x = 3$, y compruébala con la fórmula de la distancia.

## Solución

1. Longitud de arco de $y = f(x)$ en $[a, b]$: $L = \int_{a}^{b} \sqrt{1 + \left[f'(x)\right]^2}\,dx$. Aquí $f'(x) = 2$.
2. Planteamos:

   $$
   L = \int_{0}^{3} \sqrt{1 + 2^2}\,dx = \int_{0}^{3} \sqrt{5}\,dx = 3\sqrt{5}
   $$

3. Comprobación: los extremos son $(0, 1)$ y $(3, 7)$; su distancia es $\sqrt{3^2 + 6^2} = \sqrt{45} = 3\sqrt{5}$.

**Resultado final:** $L = 3\sqrt{5} \approx 6.71$ unidades.
