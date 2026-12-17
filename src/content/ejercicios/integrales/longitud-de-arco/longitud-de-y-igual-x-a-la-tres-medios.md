---
titulo: "Longitud de arco de y = x^(3/2)"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "basico"
metodo: "Longitud de arco y sustitución"
orden: 2
grafica:
  x: [-0.5, 4.5]
  y: [-1, 9]
  curvas:
    - expr: "x^(3/2)"
      etiqueta: 'y = x^{3/2}'
      desde: 0
      hasta: 4
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 4
      y: 8
      etiqueta: '(4, 8)'
  descripcion: "Arco de la curva y = x^(3/2) entre (0, 0) y (4, 8)."
---

## Enunciado

Calcula la longitud del arco de la curva $y = x^{3/2}$ entre $x = 0$ y $x = 4$.

## Solución

1. Derivada: $y' = \frac{3}{2}x^{1/2}$, así que $1 + (y')^2 = 1 + \frac{9x}{4}$.
2. Longitud:

   $$
   L = \int_{0}^{4} \sqrt{1 + \frac{9x}{4}}\,dx
   $$

3. Sustitución $u = 1 + \frac{9x}{4}$, $du = \frac{9}{4}\,dx$; límites $u = 1$ y $u = 10$:

   $$
   L = \frac{4}{9}\int_{1}^{10} u^{1/2}\,du = \frac{4}{9} \cdot \frac{2}{3}\left[u^{3/2}\right]_{1}^{10} = \frac{8}{27}\left(10\sqrt{10} - 1\right)
   $$

**Resultado final:** $L = \dfrac{8}{27}\left(10\sqrt{10} - 1\right) \approx 9.07$ unidades.
