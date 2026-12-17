---
titulo: "Rectángulo de área máxima con perímetro fijo"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "basico"
metodo: "Función objetivo de una variable y primera derivada"
orden: 1
grafica:
  x: [-1, 21]
  y: [-10, 120]
  curvas:
    - expr: "20x - x^2"
      etiqueta: 'A(x) = 20x - x^2'
      desde: 0
      hasta: 20
  puntos:
    - x: 10
      y: 100
      etiqueta: '(10, 100)'
  descripcion: "Área A(x) = 20x − x² del rectángulo de perímetro 40 según su lado x; el máximo, 100 m², se alcanza en x = 10."
---

## Enunciado

De todos los rectángulos de perímetro $40$ m, ¿cuál tiene área máxima?

## Solución

1. **Variables**: $x$ e $y$ son los lados del rectángulo, en metros.
2. **Restricción** (perímetro fijo), para quedarnos con una sola variable:

   $$
   2x + 2y = 40 \implies y = 20 - x, \qquad 0 < x < 20
   $$

3. **Función objetivo** (lo que se maximiza):

   $$
   A(x) = x(20 - x) = 20x - x^2
   $$

4. **Punto crítico**:

   $$
   A'(x) = 20 - 2x = 0 \implies x = 10
   $$

5. **Verificación**: $A''(x) = -2 < 0$, así que es un máximo (ver gráfica de $A$).
6. **Respuesta**: $x = 10$ e $y = 20 - 10 = 10$. El rectángulo óptimo es un cuadrado, de área $100$ m².

**Resultado final:** El cuadrado de $10 \times 10$ m, con área máxima de $100$ m².
