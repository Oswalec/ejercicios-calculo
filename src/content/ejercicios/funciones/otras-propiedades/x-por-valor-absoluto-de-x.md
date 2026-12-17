---
titulo: "Simetría y expresión por partes de x|x|"
tema: "funciones"
seccion: "otras-propiedades"
dificultad: "intermedio"
metodo: "Definición del valor absoluto y criterio de imparidad"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-2, 2]
  y: [-2, 2]
  curvas:
    - expr: "x abs(x)"
      etiqueta: 'f(x) = x|x|'
  puntos:
    - x: 0
      y: 0
  descripcion: "f(x) = x|x| es −x² para x < 0 y x² para x ≥ 0: la gráfica es simétrica respecto del origen."
---

## Enunciado

Sea $f(x) = x|x|$. Escríbela por partes y determina su simetría.

## Solución

1. **Definición del valor absoluto**, en dos casos:
   - Si $x \ge 0$: $|x| = x$, así que $f(x) = x \cdot x = x^2$.
   - Si $x < 0$: $|x| = -x$, así que $f(x) = x(-x) = -x^2$.
2. **Gráfica**: la mitad derecha de la parábola $y = x^2$ y la mitad izquierda de $y = -x^2$.
3. **Simetría**, usando $|-x| = |x|$:

   $$
   f(-x) = (-x)\,|-x| = -x|x| = -f(x)
   $$

   Es impar: su gráfica es simétrica respecto del origen.

**Resultado final:** $f(x) = \begin{cases} x^2, & x \ge 0 \\ -x^2, & x < 0 \end{cases}$; es impar (simétrica respecto del origen).
