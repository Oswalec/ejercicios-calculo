---
titulo: "Nivel de producción con costo promedio mínimo"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "basico"
metodo: "Minimización del costo promedio"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [0, 40]
  y: [0, 60]
  curvas:
    - expr: "x + 4 + 100/x"
      etiqueta: '\overline{C}(x) = x + 4 + \dfrac{100}{x}'
      desde: 1.5
  puntos:
    - x: 10
      y: 24
      etiqueta: 'mín (10, 24)'
  descripcion: "El costo promedio C(x)/x = x + 4 + 100/x baja y luego sube; su mínimo está en x = 10, con S/ 24 por unidad."
---

## Enunciado

El costo total de producir $x$ unidades es $C(x) = x^2 + 4x + 100$ soles. ¿Para qué producción es mínimo el costo promedio por unidad?

## Solución

1. **Función objetivo**: el costo promedio por unidad es el costo total entre las unidades:

   $$
   \overline{C}(x) = \frac{C(x)}{x} = x + 4 + \frac{100}{x}, \qquad x > 0
   $$

2. **Punto crítico**:

   $$
   \overline{C}\,'(x) = 1 - \frac{100}{x^2} = 0 \implies x^2 = 100 \implies x = 10
   $$

   (descartamos $x = -10$, fuera del dominio).
3. **Verificación**: $\overline{C}\,''(x) = \frac{200}{x^3} > 0$ para $x > 0$: mínimo.
4. **Respuesta**: $\overline{C}(10) = 10 + 4 + 10 = 24$ soles por unidad.

**Resultado final:** $x = 10$ unidades, con costo promedio mínimo de S/ 24 por unidad.
