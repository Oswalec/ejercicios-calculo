---
titulo: "Utilidad máxima con demanda lineal"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "intermedio"
metodo: "Utilidad = ingreso − costo y primera derivada"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [0, 170]
  y: [-600, 3000]
  curvas:
    - expr: "-0.5x^2 + 80x - 500"
      etiqueta: 'U(q) = -0.5q^2 + 80q - 500'
      desde: 0
      hasta: 160
  puntos:
    - x: 80
      y: 2700
      etiqueta: 'máx (80, 2700)'
  descripcion: "La utilidad U(q) = −0.5q² + 80q − 500 es una parábola que abre hacia abajo; su vértice (80, 2700) es la utilidad máxima."
---

## Enunciado

Una empresa vende $q$ unidades al precio $p = 100 - 0.5q$ soles, y su costo es $C(q) = 20q + 500$. ¿Cuántas unidades maximizan la utilidad? ¿A qué precio y cuál es la utilidad máxima?

## Solución

1. Ingreso: $I(q) = pq = 100q - 0.5q^2$. Utilidad: $U(q) = I(q) - C(q) = 80q - 0.5q^2 - 500$.
2. $U'(q) = 80 - q = 0$ en $q = 80$. Como $U''(q) = -1 < 0$, es un máximo.
3. Precio: $p = 100 - 0.5(80) = 60$ soles.
4. Utilidad máxima: $U(80) = 6400 - 3200 - 500 = 2700$ soles. Equivalentemente, en el óptimo el ingreso marginal ($100 - q = 20$) iguala al costo marginal ($20$).

**Resultado final:** $q = 80$ unidades a S/ 60; utilidad máxima de S/ 2700.
