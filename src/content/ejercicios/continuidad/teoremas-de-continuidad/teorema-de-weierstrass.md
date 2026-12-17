---
titulo: "Teorema de Weierstrass: máximo y mínimo garantizados"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Teorema de Weierstrass y acotación algebraica"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3]
  y: [-0.2, 0.7]
  curvas:
    - expr: "x/(x^2 + 1)"
      estilo: "referencia"
    - expr: "x/(x^2 + 1)"
      etiqueta: 'f(x) = \dfrac{x}{x^2 + 1}'
      estilo: "principal"
      desde: 0
      hasta: 2
  puntos:
    - x: 0
      y: 0
      etiqueta: 'mín (0, 0)'
    - x: 1
      y: 0.5
      etiqueta: 'máx (1, 1/2)'
    - x: 2
      y: 0.4
  descripcion: "En [0, 2] (tramo resaltado), x/(x² + 1) es continua y alcanza su máximo 1/2 en x = 1 y su mínimo 0 en x = 0."
---

## Enunciado

Justifica que $f(x) = \dfrac{x}{x^2 + 1}$ alcanza un máximo y un mínimo absolutos en $[0, 2]$, y hállalos.

## Solución

1. **Teorema de Weierstrass**: toda función continua en un intervalo cerrado y acotado $[a, b]$ alcanza en él un máximo y un mínimo absolutos.
2. **Hipótesis**: $f$ es continua en $[0, 2]$ (cociente de polinomios con denominador $x^2 + 1 > 0$). Los extremos existen.
3. **Máximo**: como $(x - 1)^2 \ge 0$,

   $$
   x^2 + 1 \ge 2x \implies f(x) = \frac{x}{x^2 + 1} \le \frac{x}{2x} = \frac{1}{2}, \qquad x > 0
   $$

   La igualdad ocurre en $x = 1$: $f(1) = \frac{1}{2}$.
4. **Mínimo**: en $[0, 2]$, numerador y denominador son $\ge 0$, así que $f(x) \ge 0$, y $f(0) = 0$.
5. **Comprobación** en el otro extremo: $f(2) = \frac{2}{5}$, que está entre $0$ y $\frac{1}{2}$.

**Resultado final:** Máximo absoluto $\dfrac{1}{2}$ en $x = 1$; mínimo absoluto $0$ en $x = 0$.
