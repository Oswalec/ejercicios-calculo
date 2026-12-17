---
titulo: "Sólido con secciones transversales cuadradas"
tema: "integrales"
seccion: "volumenes"
dificultad: "avanzado"
metodo: "Volumen por áreas de secciones transversales"
orden: 10
grafica:
  x: [-3.5, 3.5]
  y: [-2.2, 2.2]
  curvas:
    - expr: "sqrt(4 - x^2)"
      etiqueta: 'x^2 + y^2 = 4'
      desde: -2
      hasta: 2
    - expr: "-sqrt(4 - x^2)"
      estilo: "principal"
      desde: -2
      hasta: 2
  segmentos:
    - de: [1, -1.732051]
      a: [1, 1.732051]
      estilo: "secundaria"
  textos:
    - x: 2.6
      y: 0.4
      texto: "lado"
  descripcion: "Base del sólido: el círculo x² + y² ≤ 4. El segmento ámbar es el lado de una sección cuadrada perpendicular al eje x, de longitud 2√(4 − x²)."
---

## Enunciado

La base de un sólido es el círculo $x^2 + y^2 \le 4$. Cada sección transversal perpendicular al eje $x$ es un cuadrado. Calcula el volumen del sólido.

## Solución

1. A la abscisa $x$, con $-2 \le x \le 2$, el círculo va de $y = -\sqrt{4 - x^2}$ a $y = \sqrt{4 - x^2}$. El lado del cuadrado es $\ell(x) = 2\sqrt{4 - x^2}$.
2. Área de la sección: $A(x) = \ell(x)^2 = 4\left(4 - x^2\right)$.
3. El volumen es la integral de las áreas de las secciones:

   $$
   V = \int_{-2}^{2} A(x)\,dx = \int_{-2}^{2} 4\left(4 - x^2\right) dx = 8\int_{0}^{2} \left(4 - x^2\right) dx
   $$

4. Calculamos: $V = 8\left[4x - \frac{x^3}{3}\right]_{0}^{2} = 8\left(8 - \frac{8}{3}\right) = \frac{128}{3}$.

**Resultado final:** $V = \dfrac{128}{3}$ unidades cúbicas.
