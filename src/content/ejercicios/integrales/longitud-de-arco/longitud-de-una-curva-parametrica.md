---
titulo: "Longitud de una curva paramétrica"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "intermedio"
metodo: "Longitud de arco paramétrica y sustitución"
orden: 8
grafica:
  x: [-0.5, 3.5]
  y: [-0.3, 3.8]
  curvas:
    - expr: "2/3 x^3"
      exprX: "x^2"
      etiqueta: 'x = t^2,\ y = \tfrac{2}{3}t^3'
      desde: 0
      hasta: 1.732051
  puntos:
    - x: 0
      y: 0
      etiqueta: 't = 0'
    - x: 3
      y: 3.4641
      etiqueta: 't = √3'
  descripcion: "Curva paramétrica x = t², y = (2/3)t³ para 0 ≤ t ≤ √3, desde (0, 0) hasta (3, 2√3)."
---

## Enunciado

Calcula la longitud de la curva $x = t^2$, $y = \dfrac{2}{3}t^3$ para $0 \le t \le \sqrt{3}$.

## Solución

1. Longitud paramétrica: $L = \int_{a}^{b} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$. Aquí $\frac{dx}{dt} = 2t$ y $\frac{dy}{dt} = 2t^2$.
2. Radicando: $4t^2 + 4t^4 = 4t^2\left(1 + t^2\right)$. Para $t \ge 0$: $\sqrt{4t^2\left(1 + t^2\right)} = 2t\sqrt{1 + t^2}$.
3. Longitud:

   $$
   L = \int_{0}^{\sqrt{3}} 2t\sqrt{1 + t^2}\,dt
   $$

4. Sustitución $u = 1 + t^2$, $du = 2t\,dt$; límites $u = 1$ y $u = 4$:

   $$
   L = \int_{1}^{4} u^{1/2}\,du = \frac{2}{3}\left[u^{3/2}\right]_{1}^{4} = \frac{2}{3}(8 - 1) = \frac{14}{3}
   $$

**Resultado final:** $L = \dfrac{14}{3}$ unidades.
