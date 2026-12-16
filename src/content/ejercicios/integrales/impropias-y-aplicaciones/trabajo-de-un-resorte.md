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

1. Ley de Hooke: para estirar el resorte $x$ metros se necesita la fuerza $F(x) = kx = 200x$ newtons. La fuerza varía con $x$.
2. Con una fuerza variable, el trabajo es $W = \int_a^b F(x)\,dx$.
3. $W = \int_0^{0.3} 200x\,dx = \left[100x^2\right]_0^{0.3} = 100 \cdot 0.09 = 9$.
4. Las unidades son N·m, es decir, julios.

**Resultado final:** $W = 9$ J.
