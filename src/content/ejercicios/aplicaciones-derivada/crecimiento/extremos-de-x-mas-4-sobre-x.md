---
titulo: "Extremos absolutos de x + 4/x"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Método del intervalo cerrado"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [0, 5]
  y: [0, 7]
  curvas:
    - expr: "x + 4/x"
      estilo: "referencia"
      desde: 0.6
    - expr: "x + 4/x"
      etiqueta: 'f(x) = x + \dfrac{4}{x}'
      estilo: "principal"
      desde: 1
      hasta: 4
  puntos:
    - x: 1
      y: 5
      etiqueta: '(1, 5)'
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
    - x: 4
      y: 5
      etiqueta: '(4, 5)'
  descripcion: "En [1, 4], f(x) = x + 4/x tiene su mínimo absoluto 4 en x = 2 y su máximo absoluto 5 en ambos extremos."
---

## Enunciado

Halla el máximo y el mínimo absolutos de $f(x) = x + \dfrac{4}{x}$ en $[1, 4]$.

## Solución

1. $f$ es continua en $[1, 4]$, porque $x \neq 0$ en todo el intervalo.
2. $f'(x) = 1 - \frac{4}{x^2} = \frac{x^2 - 4}{x^2}$. En $[1, 4]$ se anula en $x = 2$.
3. Evaluamos: $f(1) = 5$, $f(2) = 2 + 2 = 4$ y $f(4) = 4 + 1 = 5$.
4. El mínimo es $4$ y el máximo es $5$, que se alcanza en ambos extremos.

**Resultado final:** Mínimo absoluto $4$ en $x = 2$; máximo absoluto $5$ en $x = 1$ y $x = 4$.
