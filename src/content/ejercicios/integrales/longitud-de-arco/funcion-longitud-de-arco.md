---
titulo: "Función longitud de arco y punto a una distancia dada"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "avanzado"
metodo: "Función longitud de arco s(x) con cuadrado perfecto"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3.5]
  y: [-1, 15]
  curvas:
    - expr: "(x^2 + 2)^(3/2)/3"
      estilo: "referencia"
      desde: -0.5
      hasta: 3.3
    - expr: "(x^2 + 2)^(3/2)/3"
      etiqueta: 'y = \tfrac{1}{3}\left(x^2 + 2\right)^{3/2}'
      estilo: "principal"
      desde: 0
      hasta: 3
  puntos:
    - x: 0
      y: 0.9428
      etiqueta: 'x = 0'
    - x: 3
      y: 12.161
      etiqueta: 'x = 3'
  descripcion: "Curva y = (x² + 2)^(3/2)/3; desde x = 0, el arco mide 12 unidades al llegar a x = 3."
---

## Enunciado

Para la curva $y = \dfrac{1}{3}\left(x^2 + 2\right)^{3/2}$, halla la función longitud de arco $s(x)$ medida desde $x = 0$, y determina en qué punto $x > 0$ el arco recorrido mide $12$ unidades.

## Solución

1. Función longitud de arco: $s(x) = \int_{0}^{x} \sqrt{1 + \left[y'(t)\right]^2}\,dt$.
2. Derivada (regla de la cadena): $y' = \frac{1}{3} \cdot \frac{3}{2}\left(x^2 + 2\right)^{1/2} \cdot 2x = x\sqrt{x^2 + 2}$.
3. Cuadrado perfecto:

   $$
   1 + (y')^2 = 1 + x^2\left(x^2 + 2\right) = x^4 + 2x^2 + 1 = \left(x^2 + 1\right)^2
   $$

   y la raíz es $x^2 + 1$.
4. Entonces:

   $$
   s(x) = \int_{0}^{x} \left(t^2 + 1\right) dt = \frac{x^3}{3} + x
   $$

5. Buscamos $s(x) = 12$: $\frac{x^3}{3} + x = 12 \iff x^3 + 3x - 36 = 0$. Probamos $x = 3$: $27 + 9 - 36 = 0$. Factorizando, $x^3 + 3x - 36 = (x - 3)\left(x^2 + 3x + 12\right)$, y el segundo factor no tiene raíces reales (discriminante $9 - 48 < 0$).
6. Como $s$ es creciente ($s'(x) = x^2 + 1 > 0$), la única solución es $x = 3$.

**Resultado final:** $s(x) = \dfrac{x^3}{3} + x$, y el arco mide $12$ unidades en $x = 3$.
