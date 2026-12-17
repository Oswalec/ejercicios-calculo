---
titulo: "Longitud de arco de una curva"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Fórmula L = ∫√(1 + (y')²) dx"
orden: 9
grafica:
  x: [-0.5, 4]
  y: [-0.5, 4.5]
  curvas:
    - expr: "2/3 x^(3/2)"
      estilo: "referencia"
      desde: 0
      hasta: 4
    - expr: "2/3 x^(3/2)"
      etiqueta: 'y = \tfrac{2}{3}x^{3/2}'
      estilo: "principal"
      desde: 0
      hasta: 3
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 3
      y: 3.4641
      etiqueta: '(3, 2√3)'
  descripcion: "Arco de la curva y = (2/3)x^(3/2) entre (0, 0) y (3, 2√3): es la longitud que se pide."
---

## Enunciado

Calcula la longitud de la curva $y = \dfrac{2}{3}x^{3/2}$ entre $x = 0$ y $x = 3$.

## Solución

1. Fórmula de la longitud de arco de $y = f(x)$ en $[a, b]$:

   $$
   L = \int_{a}^{b} \sqrt{1 + \left[f'(x)\right]^2}\,dx
   $$

2. Derivada:

   $$
   f'(x) = \frac{2}{3} \cdot \frac{3}{2}x^{1/2} = \sqrt{x} \implies 1 + \left[f'(x)\right]^2 = 1 + x
   $$

3. Planteamos e integramos (sustitución $u = 1 + x$, $du = dx$):

   $$
   L = \int_{0}^{3} \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_{0}^{3} = \frac{2}{3}\left(4^{3/2} - 1^{3/2}\right) = \frac{2}{3}(8 - 1)
   $$

4. Resultado: $L = \frac{14}{3} \approx 4.67$.

**Resultado final:** $L = \dfrac{14}{3}$ unidades.
