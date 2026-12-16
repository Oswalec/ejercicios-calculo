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

1. Las rectas paralelas tienen la misma pendiente. La recta dada tiene pendiente $5$.
2. Pendiente de la tangente: $f'(x) = 2x - 3$.
3. Igualamos: $2x - 3 = 5$, de donde $x = 4$.
4. Ordenada: $f(4) = 16 - 12 = 4$. La tangente allí es $y - 4 = 5(x - 4)$, es decir, $y = 5x - 16$.

**Resultado final:** El punto es $(4, 4)$, con tangente $y = 5x - 16$.
