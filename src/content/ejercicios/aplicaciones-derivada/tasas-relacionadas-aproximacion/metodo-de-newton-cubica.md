---
titulo: "Método de Newton para una ecuación cúbica"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "avanzado"
metodo: "Método de Newton-Raphson"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [1.2, 1.6]
  y: [-0.6, 1.6]
  curvas:
    - expr: "x^3 - x - 1"
      etiqueta: 'f(x) = x^3 - x - 1'
    - expr: "0.875 + 5.75(x - 1.5)"
      estilo: "referencia"
    - expr: "0.100764 + 4.449905(x - 1.347826)"
      estilo: "referencia"
  segmentos:
    - de: [1.347826, 0]
      a: [1.347826, 0.100764]
      estilo: "referencia"
  puntos:
    - x: 1.5
      y: 0.875
      etiqueta: 'x₀'
    - x: 1.3478
      y: 0
      etiqueta: 'x₁'
    - x: 1.3252
      y: 0
      etiqueta: 'x₂'
  descripcion: "Cada paso del método de Newton sigue la recta tangente (punteada) desde el punto de la curva hasta el eje x: de x₀ = 1.5 a x₁ ≈ 1.3478 y luego a x₂ ≈ 1.3252, muy cerca de la raíz."
---

## Enunciado

Aplica dos iteraciones del método de Newton a $x^3 - x - 1 = 0$ desde $x_0 = 1.5$.

## Solución

1. **Método de Newton**:

   $$
   x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}, \qquad f(x) = x^3 - x - 1, \quad f'(x) = 3x^2 - 1
   $$

2. **Primera iteración** ($x_0 = 1.5$):

   $$
   f(1.5) = 3.375 - 1.5 - 1 = 0.875, \qquad f'(1.5) = 6.75 - 1 = 5.75
   $$

   $$
   x_1 = 1.5 - \frac{0.875}{5.75} \approx 1.5 - 0.152174 = 1.347826
   $$

3. **Segunda iteración**: con $x_1^3 \approx 2.448514$ y $x_1^2 \approx 1.816635$,

   $$
   f(x_1) \approx 2.448514 - 1.347826 - 1 = 0.100688, \qquad f'(x_1) \approx 3(1.816635) - 1 = 4.449905
   $$

   $$
   x_2 \approx 1.347826 - \frac{0.100688}{4.449905} \approx 1.347826 - 0.022627 = 1.325199
   $$

4. La raíz real es $1.324718\ldots$: con dos iteraciones el error ya es menor que $0.0005$. Por bisección (sección 3.5) hacían falta muchos más pasos.

**Resultado final:** $x_2 \approx 1.3252$ (raíz real $\approx 1.3247$).
