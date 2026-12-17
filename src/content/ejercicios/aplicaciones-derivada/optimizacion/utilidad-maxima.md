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

1. **Ingreso**: precio por cantidad.

   $$
   I(q) = pq = (100 - 0.5q)q = 100q - 0.5q^2
   $$

2. **Función objetivo** (utilidad = ingreso − costo):

   $$
   U(q) = 100q - 0.5q^2 - (20q + 500) = 80q - 0.5q^2 - 500
   $$

3. **Punto crítico**:

   $$
   U'(q) = 80 - q = 0 \implies q = 80
   $$

4. **Verificación**: $U''(q) = -1 < 0$: máximo.
5. **Respuesta**: precio $p = 100 - 0.5(80) = 60$ soles y utilidad $U(80) = 6400 - 3200 - 500 = 2700$ soles.
6. Interpretación económica: en el óptimo, el ingreso marginal ($I'(80) = 100 - 80 = 20$) es igual al costo marginal ($C'(q) = 20$).

**Resultado final:** $q = 80$ unidades a S/ 60; utilidad máxima de S/ 2700.
