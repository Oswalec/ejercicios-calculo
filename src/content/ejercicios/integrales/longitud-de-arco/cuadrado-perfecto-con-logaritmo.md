---
titulo: "Longitud de arco con un cuadrado perfecto y un logaritmo"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "intermedio"
metodo: "Completar un cuadrado perfecto bajo la raíz"
orden: 4
grafica:
  x: [0, 3.2]
  y: [0, 2.2]
  curvas:
    - expr: "x^2/4 - ln(x)/2"
      estilo: "referencia"
      desde: 0.3
      hasta: 3.1
    - expr: "x^2/4 - ln(x)/2"
      etiqueta: 'y = \tfrac{x^2}{4} - \tfrac{\ln x}{2}'
      estilo: "principal"
      desde: 1
      hasta: 2.718282
  puntos:
    - x: 1
      y: 0.25
      etiqueta: '(1, 1/4)'
    - x: 2.7183
      y: 1.3473
      etiqueta: 'x = e'
  descripcion: "Arco de y = x²/4 − (ln x)/2 entre x = 1 y x = e (tramo resaltado)."
---

## Enunciado

Calcula la longitud del arco de $y = \dfrac{x^2}{4} - \dfrac{\ln x}{2}$ entre $x = 1$ y $x = e$.

## Solución

1. Derivada: $y' = \frac{x}{2} - \frac{1}{2x}$.
2. Cuadrado: $(y')^2 = \frac{x^2}{4} - \frac{1}{2} + \frac{1}{4x^2}$. Entonces:

   $$
   1 + (y')^2 = \frac{x^2}{4} + \frac{1}{2} + \frac{1}{4x^2} = \left(\frac{x}{2} + \frac{1}{2x}\right)^2
   $$

3. Para $x > 0$: $\sqrt{1 + (y')^2} = \frac{x}{2} + \frac{1}{2x}$.
4. Longitud:

   $$
   L = \int_{1}^{e} \left(\frac{x}{2} + \frac{1}{2x}\right) dx = \left[\frac{x^2}{4} + \frac{\ln x}{2}\right]_{1}^{e} = \left(\frac{e^2}{4} + \frac{1}{2}\right) - \frac{1}{4} = \frac{e^2 + 1}{4}
   $$

**Resultado final:** $L = \dfrac{e^2 + 1}{4} \approx 2.10$ unidades.
