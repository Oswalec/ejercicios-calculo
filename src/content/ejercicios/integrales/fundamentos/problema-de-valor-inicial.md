---
titulo: "Hallar una función a partir de su derivada y un valor"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Integración y condición inicial"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-2.5, 2.5]
  y: [-2, 14]
  curvas:
    - expr: "2x^3 - 4x + 7"
      etiqueta: 'f(x) = 2x^3 - 4x + 7'
  puntos:
    - x: 1
      y: 5
      etiqueta: '(1, 5)'
  descripcion: "Gráfica de f(x) = 2x³ − 4x + 7: de todas las primitivas de 6x² − 4, es la única que pasa por (1, 5)."
---

## Enunciado

Halla $f$ si $f'(x) = 6x^2 - 4$ y $f(1) = 5$.

## Solución

1. Integramos la derivada para obtener la familia de funciones:

   $$
   f(x) = \int \left(6x^2 - 4\right) dx = 6 \cdot \frac{x^3}{3} - 4x + C = 2x^3 - 4x + C
   $$

2. Usamos la condición inicial $f(1) = 5$ para fijar $C$:

   $$
   2(1)^3 - 4(1) + C = 5 \implies -2 + C = 5 \implies C = 7
   $$

3. Comprobación: $f'(x) = 6x^2 - 4$ y $f(1) = 2 - 4 + 7 = 5$.

**Resultado final:** $f(x) = 2x^3 - 4x + 7$
