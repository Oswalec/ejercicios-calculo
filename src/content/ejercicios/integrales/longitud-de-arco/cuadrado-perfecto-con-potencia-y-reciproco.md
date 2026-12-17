---
titulo: "Longitud de arco con un cuadrado perfecto: potencia y recíproco"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "intermedio"
metodo: "Completar un cuadrado perfecto bajo la raíz"
orden: 3
grafica:
  x: [0, 2.5]
  y: [0, 2]
  curvas:
    - expr: "x^3/6 + 1/(2x)"
      estilo: "referencia"
      desde: 0.35
      hasta: 2.4
    - expr: "x^3/6 + 1/(2x)"
      etiqueta: 'y = \tfrac{x^3}{6} + \tfrac{1}{2x}'
      estilo: "principal"
      desde: 1
      hasta: 2
  puntos:
    - x: 1
      y: 0.6667
      etiqueta: '(1, 2/3)'
    - x: 2
      y: 1.5833
      etiqueta: '(2, 19/12)'
  descripcion: "Arco de y = x³/6 + 1/(2x) entre x = 1 y x = 2 (tramo resaltado)."
---

## Enunciado

Calcula la longitud del arco de $y = \dfrac{x^3}{6} + \dfrac{1}{2x}$ entre $x = 1$ y $x = 2$.

## Solución

1. Derivada: $y' = \frac{x^2}{2} - \frac{1}{2x^2}$.
2. Cuadrado: $(y')^2 = \frac{x^4}{4} - \frac{1}{2} + \frac{1}{4x^4}$. Al sumar $1$ cambia el signo del término central:

   $$
   1 + (y')^2 = \frac{x^4}{4} + \frac{1}{2} + \frac{1}{4x^4} = \left(\frac{x^2}{2} + \frac{1}{2x^2}\right)^2
   $$

3. La raíz sale exacta (la expresión es positiva): $\sqrt{1 + (y')^2} = \frac{x^2}{2} + \frac{1}{2x^2}$.
4. Longitud:

   $$
   L = \int_{1}^{2} \left(\frac{x^2}{2} + \frac{1}{2x^2}\right) dx = \left[\frac{x^3}{6} - \frac{1}{2x}\right]_{1}^{2} = \left(\frac{4}{3} - \frac{1}{4}\right) - \left(\frac{1}{6} - \frac{1}{2}\right) = \frac{13}{12} + \frac{1}{3} = \frac{17}{12}
   $$

**Resultado final:** $L = \dfrac{17}{12}$ unidades.
