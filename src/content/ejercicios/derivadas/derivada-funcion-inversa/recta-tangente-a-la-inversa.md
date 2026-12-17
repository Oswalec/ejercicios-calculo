---
titulo: "Recta tangente a la gráfica de una inversa"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "avanzado"
metodo: "Teorema de la función inversa y ecuación punto-pendiente"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-3.5, 6.5]
  y: [-3.5, 6.5]
  curvas:
    - expr: "x^3 + 2x + 1"
      etiqueta: 'y = f(x)'
      desde: -1.2
      hasta: 1.3
    - expr: "x"
      exprX: "x^3 + 2x + 1"
      etiqueta: 'y = f^{-1}(x)'
      desde: -1.2
      hasta: 1.3
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
    - expr: "(x + 1)/5"
      estilo: "referencia"
      desde: 0.5
      hasta: 6.5
    - expr: "5x - 1"
      estilo: "referencia"
      desde: 0.6
      hasta: 1.4
  puntos:
    - x: 1
      y: 4
      etiqueta: '(1, 4)'
    - x: 4
      y: 1
      etiqueta: '(4, 1)'
  descripcion: "La gráfica de f(x) = x³ + 2x + 1 y la de su inversa, reflejada respecto de y = x. La tangente a la inversa en (4, 1) tiene pendiente 1/5, el recíproco de la pendiente 5 de f en (1, 4)."
---

## Enunciado

Sea $f(x) = x^3 + 2x + 1$. Halla la ecuación de la recta tangente a la gráfica de $f^{-1}$ en el punto de abscisa $x = 4$.

## Solución

1. **Inyectividad**: $f'(x) = 3x^2 + 2 > 0$, así que $f$ tiene inversa.
2. **Punto de tangencia**: buscamos $a$ con $f(a) = 4$. En $a = 1$: $1 + 2 + 1 = 4$. Entonces $f^{-1}(4) = 1$ y el punto es $(4, 1)$.
3. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$

   Con $f'(1) = 3 + 2 = 5$, la pendiente es $m = \frac{1}{5}$.
4. **Ecuación punto-pendiente**:

   $$
   y - 1 = \frac{1}{5}(x - 4) \implies y = \frac{1}{5}x + \frac{1}{5}
   $$

5. **Comprobación geométrica**: la tangente a $f$ en $(1, 4)$ es $y = 5x - 1$. Al intercambiar $x$ e $y$ queda $x = 5y - 1$, es decir, $y = \frac{x + 1}{5}$: la misma recta.

**Resultado final:** $y = \dfrac{x + 1}{5}$
