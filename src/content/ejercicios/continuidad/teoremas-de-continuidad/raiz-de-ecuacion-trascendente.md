---
titulo: "Raíz de una ecuación trascendente"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Teorema de Bolzano aplicado a la diferencia"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1, 2]
  y: [-0.5, 4]
  curvas:
    - expr: "e^x"
      etiqueta: 'y = e^x'
    - expr: "3 - x"
      etiqueta: 'y = 3 - x'
  puntos:
    - x: 0.7921
      y: 2.2079
      etiqueta: 'c'
  descripcion: "Las gráficas de y = eˣ e y = 3 − x se cortan en un punto con abscisa c entre 0 y 1: allí eˣ = 3 − x."
---

## Enunciado

Demuestra que la ecuación $e^{x} = 3 - x$ tiene una solución en $(0, 1)$.

## Solución

1. **Pasamos todo a un lado**: las soluciones de $e^{x} = 3 - x$ son los ceros de

   $$
   g(x) = e^{x} + x - 3
   $$

2. **Teorema de Bolzano**: si $f$ es continua en $[a, b]$ y $f(a)$ y $f(b)$ tienen signos opuestos, es decir,

   $$
   f(a)\,f(b) < 0
   $$

   entonces existe $c \in (a, b)$ con $f(c) = 0$.
3. **Continuidad**: $g$ es suma de funciones continuas, continua en $[0, 1]$.
4. **Signos**:

   $$
   g(0) = 1 + 0 - 3 = -2 < 0, \qquad g(1) = e + 1 - 3 = e - 2 > 0
   $$

   (porque $e \approx 2.718 > 2$).
5. **Conclusión**: existe $c \in (0, 1)$ con $g(c) = 0$, es decir, $e^{c} = 3 - c$.

**Resultado final:** Existe $c \in (0, 1)$ que satisface $e^{c} = 3 - c$.
