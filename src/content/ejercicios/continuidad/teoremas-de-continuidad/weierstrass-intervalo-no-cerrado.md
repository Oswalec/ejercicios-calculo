---
titulo: "Por qué Weierstrass exige un intervalo cerrado"
tema: "continuidad"
seccion: "teoremas-de-continuidad"
dificultad: "intermedio"
metodo: "Contraejemplo a las hipótesis del teorema"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-0.2, 2]
  y: [-1, 12]
  curvas:
    - expr: "1/x"
      etiqueta: 'f(x) = \dfrac{1}{x}'
      estilo: "principal"
      desde: 0.08
      hasta: 1
    - expr: "1/x"
      estilo: "referencia"
      desde: 1
      hasta: 2
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "En (0, 1], 1/x es continua pero crece sin límite al acercarse a 0: no tiene máximo. El intervalo no es cerrado, así que Weierstrass no se aplica."
---

## Enunciado

Muestra que $f(x) = \dfrac{1}{x}$ es continua en $(0, 1]$ pero no alcanza un máximo absoluto allí. ¿Contradice esto el teorema de Weierstrass?

## Solución

1. **Continuidad**: $f$ es continua en $(0, 1]$, porque allí $x \neq 0$.
2. **No hay máximo**: dado cualquier $M > 0$, el punto $x = \frac{1}{M + 1}$ está en $(0, 1]$ y

   $$
   f\left(\frac{1}{M + 1}\right) = M + 1 > M
   $$

   Ningún valor es el mayor: $f$ no está acotada superiormente.
3. **Sí hay mínimo**: $f$ es decreciente, así que el menor valor está en $x = 1$: $f(1) = 1$.
4. **No contradice el teorema**: Weierstrass exige un intervalo **cerrado** $[a, b]$, y $(0, 1]$ no lo es. Cerca de $0$ la función crece sin cota.

**Resultado final:** $f$ no alcanza máximo en $(0, 1]$ (no está acotada); no contradice el teorema, porque el intervalo no es cerrado.
