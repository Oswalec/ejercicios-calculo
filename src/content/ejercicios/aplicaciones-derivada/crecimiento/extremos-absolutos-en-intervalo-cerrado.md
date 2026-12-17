---
titulo: "Extremos absolutos en un intervalo cerrado"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Método del intervalo cerrado"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-1.5, 4.5]
  y: [-5, 18]
  curvas:
    - expr: "x^3 - 3x^2 + 1"
      estilo: "referencia"
    - expr: "x^3 - 3x^2 + 1"
      etiqueta: 'f(x) = x^3 - 3x^2 + 1'
      estilo: "principal"
      desde: -1
      hasta: 4
  puntos:
    - x: -1
      y: -3
      etiqueta: '(−1, −3)'
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 2
      y: -3
      etiqueta: '(2, −3)'
    - x: 4
      y: 17
      etiqueta: '(4, 17)'
  descripcion: "En [−1, 4], f(x) = x³ − 3x² + 1 alcanza su máximo absoluto 17 en x = 4 y su mínimo absoluto −3 en x = −1 y en x = 2."
---

## Enunciado

Halla el máximo y el mínimo absolutos de $f(x) = x^3 - 3x^2 + 1$ en $[-1, 4]$.

## Solución

1. Método del intervalo cerrado: como $f$ es continua en $[-1, 4]$, los extremos absolutos existen y están en números críticos interiores o en los extremos del intervalo.
2. Números críticos:

   $$
   f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \implies x = 0,\ x = 2
   $$

   Ambos están en $[-1, 4]$.
3. Evaluamos $f$ en los candidatos:

   | $x$ | $-1$ | $0$ | $2$ | $4$ |
   | --- | --- | --- | --- | --- |
   | $f(x)$ | $-3$ | $1$ | $-3$ | $17$ |

4. El mayor valor es $17$ y el menor es $-3$ (alcanzado en dos puntos).

**Resultado final:** Máximo absoluto $17$ en $x = 4$; mínimo absoluto $-3$ en $x = -1$ y $x = 2$.
