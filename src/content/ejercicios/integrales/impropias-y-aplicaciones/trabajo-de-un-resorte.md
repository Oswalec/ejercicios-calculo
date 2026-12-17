---
titulo: "Trabajo para estirar un resorte"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Trabajo como integral de una fuerza variable"
orden: 10
grafica:
  x: [-0.05, 0.4]
  y: [-8, 80]
  curvas:
    - expr: "200x"
      etiqueta: 'F(x) = 200x'
      desde: 0
      hasta: 0.4
  regiones:
    - arriba: "200x"
      desde: 0
      hasta: 0.3
  puntos:
    - x: 0.3
      y: 60
      etiqueta: '(0.3, 60)'
  descripcion: "La fuerza F(x) = 200x crece linealmente con el estiramiento x (en metros); el trabajo es el área sombreada bajo la recta entre x = 0 y x = 0.3."
---

## Enunciado

Un resorte tiene constante $k = 200$ N/m. ¿Cuánto trabajo se necesita para estirarlo $0.3$ m desde su longitud natural?

## Solución

1. Ley de Hooke: para mantener el resorte estirado $x$ metros se necesita la fuerza

   $$
   F(x) = kx = 200x \ \text{N}
   $$

   La fuerza varía con $x$, así que no basta con «fuerza por distancia».
2. Con una fuerza variable, el trabajo es la integral de la fuerza:

   $$
   W = \int_{a}^{b} F(x)\,dx
   $$

3. Desde la longitud natural ($x = 0$) hasta $x = 0.3$ m:

   $$
   W = \int_{0}^{0.3} 200x\,dx = \Big[100x^2\Big]_{0}^{0.3} = 100 \cdot 0.09 = 9
   $$

4. Unidades: N·m, es decir, julios. En la gráfica, el trabajo es el área del triángulo bajo $F(x) = 200x$: $\frac{1}{2} \cdot 0.3 \cdot 60 = 9$.

**Resultado final:** $W = 9$ J.
