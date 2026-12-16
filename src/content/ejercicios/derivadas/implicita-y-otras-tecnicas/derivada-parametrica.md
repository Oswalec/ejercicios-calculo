---
titulo: "Derivada de una curva paramétrica"
tema: "derivadas"
seccion: "implicita-y-otras-tecnicas"
dificultad: "intermedio"
metodo: "Fórmula dy/dx = (dy/dt)/(dx/dt)"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-0.5, 6]
  y: [-4, 4]
  curvas:
    - expr: "x sqrt(x) - 3sqrt(x)"
      etiqueta: 'x = t^2,\ y = t^3 - 3t'
      desde: 0
    - expr: "3sqrt(x) - x sqrt(x)"
      estilo: "principal"
      desde: 0
    - expr: "2 + 2.25(x - 4)"
      etiqueta: '\text{tangente en } t = 2'
      estilo: "referencia"
  puntos:
    - x: 4
      y: 2
      etiqueta: '(4, 2)'
  descripcion: "La curva x = t², y = t³ − 3t (no es gráfica de una función de x); en t = 2 pasa por (4, 2) con tangente de pendiente 9/4."
---

## Enunciado

Una curva está dada por $x = t^2$, $y = t^3 - 3t$. Halla $\dfrac{dy}{dx}$ en función de $t$ y su valor en $t = 2$.

## Solución

1. Para una curva paramétrica, si $\frac{dx}{dt} \neq 0$: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.
2. $\frac{dx}{dt} = 2t$ y $\frac{dy}{dt} = 3t^2 - 3$.
3. $\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$, para $t \neq 0$.
4. En $t = 2$ (el punto $(4, 2)$): $\frac{dy}{dx} = \frac{12 - 3}{4} = \frac{9}{4}$.

**Resultado final:** $\dfrac{dy}{dx} = \dfrac{3t^2 - 3}{2t}$; en $t = 2$ vale $\dfrac{9}{4}$.
