---
titulo: "Volumen de revolución por arandelas"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Método de arandelas: V = π∫(R² − r²) dx"
orden: 7
grafica:
  x: [-0.5, 1.5]
  y: [-1.25, 1.25]
  curvas:
    - expr: "x"
      etiqueta: 'y = x'
      desde: -0.2
      hasta: 1.3
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: -0.2
      hasta: 1.15
    - expr: "-x"
      estilo: "referencia"
      desde: 0
      hasta: 1
    - expr: "-x^2"
      estilo: "referencia"
      desde: 0
      hasta: 1
  regiones:
    - arriba: "x"
      abajo: "x^2"
      desde: 0
      hasta: 1
    - arriba: "-x^2"
      abajo: "-x"
      desde: 0
      hasta: 1
      estilo: "secundaria"
  descripcion: "La región entre y = x e y = x² en [0, 1] (arriba) gira alrededor del eje x; su reflejo (abajo) completa el corte del sólido: cada sección vertical es una arandela de radio exterior x y radio interior x²."
---

## Enunciado

La región entre $y = x$ e $y = x^2$, para $0 \le x \le 1$, gira alrededor del eje $x$. Calcula el volumen.

## Solución

1. En $[0, 1]$ se cumple $x \ge x^2$. Al girar, cada sección es una arandela con radio exterior $R(x) = x$ (la curva más lejana al eje) y radio interior $r(x) = x^2$.
2. Área de la arandela: $\pi\left(R^2 - r^2\right) = \pi\left(x^2 - x^4\right)$.
3. Método de arandelas:

   $$
   V = \pi\int_{0}^{1} \left(x^2 - x^4\right) dx = \pi\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_{0}^{1} = \pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{2\pi}{15}
   $$

4. Ojo: se restan los cuadrados de los radios, $R^2 - r^2$, no el cuadrado de la diferencia $(R - r)^2$.

**Resultado final:** $V = \dfrac{2\pi}{15}$ unidades cúbicas.
