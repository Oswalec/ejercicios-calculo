---
titulo: "Derivabilidad de una función por partes"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Continuidad y derivadas laterales en el empalme"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-1, 3]
  y: [-1, 6]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: -1
      hasta: 1
    - expr: "2x - 1"
      etiqueta: 'y = 2x - 1'
      desde: 1
      hasta: 3
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "En x = 1 el tramo recto 2x − 1 continúa a la parábola x² con la misma pendiente 2: la gráfica no tiene pico."
---

## Enunciado

¿Es derivable en $x = 1$ la función

$$
f(x) = \begin{cases} x^2, & x \le 1 \\ 2x - 1, & x > 1 \end{cases}
$$

## Solución

1. **Continuidad** en $x = 1$ (es condición necesaria para ser derivable):

   $$
   f(1) = 1, \qquad \lim_{x \to 1^-} x^2 = 1, \qquad \lim_{x \to 1^+} (2x - 1) = 1
   $$

   Los tres valores coinciden: $f$ es continua en $1$.
2. **Derivada por la izquierda** (tramo $x^2$):

   $$
   f'_-(1) = \lim_{h \to 0^-} \frac{(1 + h)^2 - 1}{h} = \lim_{h \to 0^-} \frac{2h + h^2}{h} = \lim_{h \to 0^-} (2 + h) = 2
   $$

3. **Derivada por la derecha** (tramo $2x - 1$, con $f(1) = 1$):

   $$
   f'_+(1) = \lim_{h \to 0^+} \frac{2(1 + h) - 1 - 1}{h} = \lim_{h \to 0^+} \frac{2h}{h} = 2
   $$

4. Las derivadas laterales coinciden, así que $f$ es derivable en $1$, con $f'(1) = 2$. En la gráfica, los dos tramos se unen sin pico.

**Resultado final:** $f$ es derivable en $x = 1$ y $f'(1) = 2$.
