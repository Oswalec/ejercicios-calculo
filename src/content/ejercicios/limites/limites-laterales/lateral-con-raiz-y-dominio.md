---
titulo: "Límite lateral con raíz en el borde del dominio"
tema: "limites"
seccion: "limites-laterales"
dificultad: "intermedio"
metodo: "Análisis del dominio y simplificación de radicales"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-5, 5]
  y: [-3, 2]
  curvas:
    - expr: "(x - 1)/sqrt(x^2 - 1)"
      etiqueta: 'f(x) = \dfrac{x - 1}{\sqrt{x^2 - 1}}'
  puntos:
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
      abierto: true
  descripcion: "La función solo existe para |x| > 1; a la derecha de x = 1 la gráfica parte de (1, 0). Por la izquierda de 1 no hay puntos del dominio cercanos."
---

## Enunciado

Calcula el siguiente límite y explica por qué solo tiene sentido por la derecha:

$$
\lim_{x \to 1^+} \frac{x - 1}{\sqrt{x^2 - 1}}
$$

## Solución

1. **Dominio**: la raíz exige $x^2 - 1 \ge 0$ y, por estar en el denominador, $x^2 - 1 > 0$. Es decir, $x < -1$ o $x > 1$. Cerca de $1$ la función solo existe a la derecha, así que el límite por la izquierda no tiene sentido.
2. **Factorizamos** para $x > 1$ (donde $x - 1 > 0$ y $x + 1 > 0$):

   $$
   x - 1 = \sqrt{x - 1}\,\sqrt{x - 1}, \qquad \sqrt{x^2 - 1} = \sqrt{x - 1}\,\sqrt{x + 1}
   $$

3. **Simplificamos** $\sqrt{x - 1}$:

   $$
   \frac{x - 1}{\sqrt{x^2 - 1}} = \frac{\sqrt{x - 1}\,\sqrt{x - 1}}{\sqrt{x - 1}\,\sqrt{x + 1}} = \frac{\sqrt{x - 1}}{\sqrt{x + 1}}
   $$

4. **Sustituimos** (la expresión es continua por la derecha en $1$):

   $$
   \lim_{x \to 1^+} \frac{\sqrt{x - 1}}{\sqrt{x + 1}} = \frac{0}{\sqrt{2}} = 0
   $$

**Resultado final:** $\displaystyle \lim_{x \to 1^+} \frac{x - 1}{\sqrt{x^2 - 1}} = 0$
