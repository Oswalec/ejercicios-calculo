---
titulo: "Rectas tangente y normal a una exponencial"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "intermedio"
metodo: "Derivada y ecuación punto-pendiente"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-2, 2]
  y: [-0.5, 2]
  curvas:
    - expr: "e^(2x)"
      etiqueta: 'f(x) = e^{2x}'
    - expr: "2x + 1"
      etiqueta: '\text{tangente}'
    - expr: "-0.5x + 1"
      etiqueta: '\text{normal}'
      estilo: "referencia"
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
  descripcion: "En (0, 1), la tangente a y = e^(2x) tiene pendiente 2 y la normal, perpendicular a ella, pendiente −1/2."
---

## Enunciado

Halla las rectas tangente y normal a $f(x) = e^{2x}$ en $x = 0$.

## Solución

1. **Punto**: $f(0) = e^{0} = 1$, es decir, $(0, 1)$.
2. **Pendiente de la tangente**, con la regla de la cadena:

   $$
   f'(x) = 2e^{2x} \implies f'(0) = 2
   $$

3. **Tangente**:

   $$
   y - 1 = 2(x - 0) \implies y = 2x + 1
   $$

4. **Normal**, con pendiente $-\frac{1}{2}$ (la recíproca opuesta de $2$):

   $$
   y - 1 = -\frac{1}{2}(x - 0) \implies y = -\frac{1}{2}x + 1
   $$

**Resultado final:** Tangente: $y = 2x + 1$. Normal: $y = -\dfrac{1}{2}x + 1$.
