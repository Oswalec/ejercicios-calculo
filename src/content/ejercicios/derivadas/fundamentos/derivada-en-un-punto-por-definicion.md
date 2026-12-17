---
titulo: "Derivada en un punto por definición"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Definición de derivada por límite"
orden: 3
grafica:
  x: [-1, 2.5]
  y: [-2, 6]
  curvas:
    - expr: "3x^2 - 2x"
      etiqueta: 'y = 3x^2 - 2x'
    - expr: "4x - 3"
      etiqueta: 'y = 4x - 3'
      estilo: "secundaria"
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "Parábola y = 3x² − 2x y su recta tangente en (1, 1), de pendiente f′(1) = 4: y = 4x − 3."
---

## Enunciado

Usa la definición para calcular $f'(1)$ si $f(x) = 3x^2 - 2x$.

## Solución

1. Definición de derivada en un punto $x = a$:

   $$
   f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
   $$

   si el límite existe.
2. Calculamos los dos valores que necesitamos, con $a = 1$:

   $$
   \begin{aligned}
   f(1) &= 3(1)^2 - 2(1) = 1 \\
   f(1 + h) &= 3\left(1 + 2h + h^2\right) - 2(1 + h) = 1 + 4h + 3h^2
   \end{aligned}
   $$

3. Formamos el cociente y simplificamos ($h \neq 0$):

   $$
   \frac{f(1 + h) - f(1)}{h} = \frac{4h + 3h^2}{h} = \frac{h(4 + 3h)}{h} = 4 + 3h
   $$

4. Tomamos el límite:

   $$
   f'(1) = \lim_{h \to 0} (4 + 3h) = 4
   $$

5. Comprobación con las reglas: $f'(x) = 6x - 2$, y $f'(1) = 4$. Es la pendiente de la recta tangente en $(1, 1)$ (ver gráfica).

**Resultado final:** $f'(1) = 4$
