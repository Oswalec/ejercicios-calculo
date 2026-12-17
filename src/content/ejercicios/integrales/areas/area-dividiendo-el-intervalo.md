---
titulo: "Área de una región que requiere dividir el intervalo"
tema: "integrales"
seccion: "areas"
dificultad: "intermedio"
metodo: "División de la región en el punto de corte"
orden: 6
grafica:
  x: [-0.5, 2.5]
  y: [-0.5, 1.5]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'y = \sqrt{x}'
      desde: 0
    - expr: "2 - x"
      etiqueta: 'y = 2 - x'
  regiones:
    - arriba: "sqrt(x)"
      desde: 0
      hasta: 1
    - arriba: "2 - x"
      desde: 1
      hasta: 2
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "Región bajo y = √x en [0, 1] y bajo la recta y = 2 − x en [1, 2], sobre el eje x; las curvas se cortan en (1, 1)."
---

## Enunciado

Calcula el área de la región limitada por $y = \sqrt{x}$, $y = 2 - x$ y el eje $x$.

## Solución

1. Corte de las curvas: $\sqrt{x} = 2 - x$. Con $x \le 2$, elevamos al cuadrado: $x = 4 - 4x + x^2 \iff x^2 - 5x + 4 = 0$, de donde $x = 1$ o $x = 4$. Solo $x = 1$ cumple $\sqrt{x} = 2 - x$ (en $x = 4$: $2 \ne -2$).
2. Cortes con el eje $x$: $\sqrt{x} = 0$ en $x = 0$ y $2 - x = 0$ en $x = 2$.
3. El borde superior cambia en $x = 1$: es $\sqrt{x}$ en $[0, 1]$ y $2 - x$ en $[1, 2]$. Dividimos:

   $$
   A = \int_{0}^{1} \sqrt{x}\,dx + \int_{1}^{2} (2 - x)\,dx
   $$

4. Primera integral: $\left[\frac{2}{3}x^{3/2}\right]_{0}^{1} = \frac{2}{3}$.
5. Segunda integral: $\left[2x - \frac{x^2}{2}\right]_{1}^{2} = (4 - 2) - \left(2 - \frac{1}{2}\right) = \frac{1}{2}$.
6. Suma: $A = \frac{2}{3} + \frac{1}{2} = \frac{7}{6}$.

**Resultado final:** $A = \dfrac{7}{6}$ unidades cuadradas.
