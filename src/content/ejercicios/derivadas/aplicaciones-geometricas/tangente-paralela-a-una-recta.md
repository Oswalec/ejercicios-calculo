---
titulo: "Tangente paralela a una recta dada"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "basico"
metodo: "Igualdad de pendientes"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-2, 6]
  y: [-6, 20]
  curvas:
    - expr: "x^2 - 3x"
      etiqueta: 'f(x) = x^2 - 3x'
    - expr: "5x - 16"
      etiqueta: 'y = 5x - 16'
    - expr: "5x + 2"
      etiqueta: 'y = 5x + 2'
      estilo: "referencia"
  puntos:
    - x: 4
      y: 4
      etiqueta: '(4, 4)'
  descripcion: "En (4, 4) la tangente a y = x² − 3x tiene pendiente 5, igual que la recta y = 5x + 2 (punteada)."
---

## Enunciado

Halla el punto de la parábola $f(x) = x^2 - 3x$ donde la recta tangente es paralela a la recta $y = 5x + 2$.

## Solución

1. Dos rectas son paralelas si tienen la misma pendiente. La recta $y = 5x + 2$ tiene pendiente $5$.
2. La pendiente de la tangente en $x$ es $f'(x) = 2x - 3$. Igualamos:

   $$
   2x - 3 = 5 \implies x = 4
   $$

3. Ordenada del punto: $f(4) = 16 - 12 = 4$. El punto es $(4, 4)$.
4. Recta tangente con pendiente $5$:

   $$
   y - 4 = 5(x - 4) \implies y = 5x - 16
   $$

**Resultado final:** El punto es $(4, 4)$, con tangente $y = 5x - 16$.
