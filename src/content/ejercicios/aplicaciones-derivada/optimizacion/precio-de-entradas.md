---
titulo: "Precio de las entradas para el máximo ingreso"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "intermedio"
metodo: "Modelación del ingreso y primera derivada"
orden: 9
grafica:
  x: [-1, 21]
  y: [0, 14500]
  curvas:
    - expr: "(20 - x)(600 + 50x)"
      etiqueta: 'I(x)'
      desde: 0
      hasta: 20
  puntos:
    - x: 4
      y: 12800
      etiqueta: '(4, 12 800)'
    - x: 0
      y: 12000
      etiqueta: '(0, 12 000)'
  descripcion: "Ingreso I(x) = (20 − x)(600 + 50x) según el descuento x; el máximo, S/ 12 800, se alcanza con un descuento de S/ 4."
---

## Enunciado

Un teatro vende $600$ entradas a S/ 20. Por cada sol de descuento vende $50$ entradas más. ¿Qué precio maximiza el ingreso?

## Solución

1. **Variable**: $x$ es el descuento en soles, con $0 \le x < 20$.
2. **Expresiones**: el precio es $20 - x$ y las entradas vendidas son $600 + 50x$.
3. **Función objetivo** (ingreso = precio × cantidad):

   $$
   I(x) = (20 - x)(600 + 50x)
   $$

4. **Punto crítico**, con la regla del producto:

   $$
   I'(x) = -1 \cdot (600 + 50x) + (20 - x) \cdot 50 = 400 - 100x = 0 \implies x = 4
   $$

5. **Verificación**: $I''(x) = -100 < 0$: máximo (ver gráfica de $I$).
6. **Respuesta**: precio $20 - 4 = 16$ soles, $600 + 200 = 800$ entradas e ingreso $16 \cdot 800 = 12\,800$ soles, frente a los S/ 12 000 sin descuento.

**Resultado final:** Precio de S/ 16, con $800$ entradas vendidas y un ingreso máximo de S/ 12 800.
