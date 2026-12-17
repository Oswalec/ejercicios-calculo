---
titulo: "Traslación horizontal f(x − h)"
tema: "funciones"
seccion: "transformaciones-graficas"
dificultad: "basico"
metodo: "Traslación horizontal"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-3, 7]
  y: [-1, 9]
  curvas:
    - expr: "x^2"
      etiqueta: 'f(x) = x^2'
      estilo: "referencia"
    - expr: "(x - 4)^2"
      etiqueta: 'g(x) = (x - 4)^2'
  puntos:
    - { x: 0, y: 0, etiqueta: "(0, 0)" }
    - { x: 4, y: 0, etiqueta: "(4, 0)" }
  descripcion: "La parábola g es la parábola f desplazada 4 unidades a la derecha; el vértice pasa de (0, 0) a (4, 0)."
---

## Enunciado

Sea $f(x) = x^2$. Describe la gráfica de $g(x) = (x - 4)^2$ respecto de la de $f$.

## Solución

1. **Identificamos la forma**: $g(x) = f(x - 4)$. El cambio está **dentro** de $f$, es decir, sobre $x$.
2. **Razonamiento**: $f$ vale $0$ cuando su argumento es $0$. En $g$, eso ocurre cuando

   $$
   x - 4 = 0 \implies x = 4
   $$

   Lo que $f$ hacía en $0$, $g$ lo hace en $4$.
3. **Efecto**: cada punto $(x, y)$ pasa a $(x + 4, y)$. La gráfica se mueve $4$ unidades **a la derecha**.
4. **El signo engaña**: $f(x - h)$ con $h > 0$ desplaza a la derecha, no a la izquierda.
5. **Cambios**: el vértice pasa de $(0, 0)$ a $(4, 0)$; el rango no cambia.

**Resultado final:** La gráfica de $g$ es la de $f$ trasladada $4$ unidades hacia la derecha, con vértice en $(4, 0)$.
