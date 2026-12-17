---
titulo: "Una recta tangente vertical"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "intermedio"
metodo: "Derivada infinita y función continua"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-2, 6]
  y: [-2, 2]
  curvas:
    - expr: "cbrt(x - 2)"
      etiqueta: 'f(x) = \sqrt[3]{x - 2}'
  segmentos:
    - de: [2, -2]
      a: [2, 2]
      estilo: "secundaria"
  puntos:
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
  descripcion: "La gráfica de ∛(x − 2) se vuelve vertical al pasar por (2, 0): su recta tangente ahí es x = 2."
---

## Enunciado

Demuestra que la gráfica de $f(x) = \sqrt[3]{x - 2}$ tiene una recta tangente vertical en $x = 2$ y escribe su ecuación.

## Solución

1. $f$ es continua en $2$, con $f(2) = 0$. La tangente es vertical si el cociente incremental tiende a $+\infty$ o a $-\infty$.
2. Cociente incremental en $x = 2$:

   $$
   \frac{f(2 + h) - f(2)}{h} = \frac{\sqrt[3]{h}}{h} = \frac{1}{\sqrt[3]{h^2}}, \qquad h \neq 0
   $$

3. Límite: $\sqrt[3]{h^2} > 0$ y tiende a $0$, así que

   $$
   \lim_{h \to 0} \frac{1}{\sqrt[3]{h^2}} = +\infty
   $$

   por ambos lados.
4. La gráfica pasa por $(2, 0)$ con pendiente infinita: la tangente es la recta vertical $x = 2$.

**Resultado final:** Tangente vertical $x = 2$, en el punto $(2, 0)$.
