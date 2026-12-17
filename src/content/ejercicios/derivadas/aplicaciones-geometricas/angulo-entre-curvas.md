---
titulo: "Ángulo entre dos curvas"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "avanzado"
metodo: "Ángulo entre las rectas tangentes"
orden: 7
grafica:
  x: [-0.5, 2]
  y: [-0.5, 2.5]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
    - expr: "sqrt(x)"
      etiqueta: 'y = \sqrt{x}'
      desde: 0
    - expr: "2x - 1"
      estilo: "referencia"
    - expr: "0.5x + 0.5"
      estilo: "referencia"
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "Las curvas y = x² e y = √x se cortan en (1, 1); el ángulo entre ellas es el que forman sus rectas tangentes en ese punto (punteadas)."
---

## Enunciado

Halla el ángulo con que se cortan las curvas $y = x^2$ e $y = \sqrt{x}$ en el punto $(1, 1)$.

## Solución

1. El ángulo entre dos curvas en un punto de corte es el ángulo entre sus rectas tangentes. Con pendientes $m_1$ y $m_2$ (y $1 + m_1m_2 \neq 0$):

   $$
   \tan\theta = \left|\frac{m_1 - m_2}{1 + m_1m_2}\right|
   $$

2. Pendiente de $y = x^2$ en $x = 1$: $y' = 2x$, así que $m_1 = 2$.
3. Pendiente de $y = \sqrt{x}$ en $x = 1$: $y' = \frac{1}{2\sqrt{x}}$, así que $m_2 = \frac{1}{2}$.
4. Sustituimos:

   $$
   \tan\theta = \left|\frac{2 - \frac{1}{2}}{1 + 2 \cdot \frac{1}{2}}\right| = \frac{3/2}{2} = \frac{3}{4}
   $$

5. Entonces $\theta = \arctan\frac{3}{4} \approx 36.87^\circ$.

**Resultado final:** $\theta = \arctan\dfrac{3}{4} \approx 36.87^\circ$
