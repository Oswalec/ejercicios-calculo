---
titulo: "El límite no depende del valor de la función en el punto"
tema: "limites"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Límites laterales y unicidad del límite"
orden: 5
grafica:
  x: [-2, 4]
  y: [-1, 6]
  curvas:
    - expr: "x + 1"
      etiqueta: 'y = x + 1'
      desde: -2
      hasta: 1
    - expr: "3 - x"
      etiqueta: 'y = 3 - x'
      desde: 1
      hasta: 4
  puntos:
    - x: 1
      y: 2
      etiqueta: '(1, 2)'
      abierto: true
    - x: 1
      y: 5
      etiqueta: 'f(1) = 5'
  descripcion: "Las dos ramas se acercan a la altura 2 cuando x tiende a 1 (hueco en (1, 2)), pero el valor de la función es f(1) = 5."
---

## Enunciado

Sea la función

$$
f(x) = \begin{cases} x + 1, & x < 1 \\ 5, & x = 1 \\ 3 - x, & x > 1 \end{cases}
$$

Calcula $\displaystyle \lim_{x \to 1} f(x)$ y compáralo con $f(1)$.

## Solución

1. **Idea clave**: el límite cuando $x \to 1$ solo usa los valores de $f$ **cerca** de $1$, con $x \neq 1$. El valor $f(1) = 5$ no interviene.
2. **Límite por la izquierda** ($x < 1$, primer tramo):

   $$
   \lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} (x + 1) = 2
   $$

3. **Límite por la derecha** ($x > 1$, tercer tramo):

   $$
   \lim_{x \to 1^+} f(x) = \lim_{x \to 1^+} (3 - x) = 2
   $$

4. **Los laterales coinciden**, así que el límite existe: $\lim_{x \to 1} f(x) = 2$.
5. **Comparación**: $f(1) = 5 \neq 2$. El límite existe aunque no coincida con el valor de la función; por eso $f$ no es continua en $x = 1$. En la gráfica, el hueco está en $(1, 2)$ y el punto aislado en $(1, 5)$.

**Resultado final:** $\displaystyle \lim_{x \to 1} f(x) = 2$, mientras que $f(1) = 5$.
