---
titulo: "Continuidad de una función por partes en el punto de empalme"
tema: "continuidad"
seccion: "conceptos-de-continuidad"
dificultad: "basico"
metodo: "Verificación de las tres condiciones con límites laterales"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-1, 4]
  y: [-1, 12]
  curvas:
    - expr: "x^2 + 1"
      etiqueta: 'y = x^2 + 1'
      desde: -1
      hasta: 2
    - expr: "3x - 1"
      etiqueta: 'y = 3x - 1'
      desde: 2
      hasta: 4
  puntos:
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
  descripcion: "Los tramos x² + 1 y 3x − 1 llegan ambos a 5 en x = 2, y f(2) = 5: la gráfica no se interrumpe."
---

## Enunciado

Determina si es continua en $x = 2$:

$$
f(x) = \begin{cases} x^2 + 1, & x < 2 \\ 5, & x = 2 \\ 3x - 1, & x > 2 \end{cases}
$$

## Solución

1. **Definición**: $f$ es continua en $a$ si se cumplen las tres condiciones

   $$
   \text{(i) } f(a) \text{ existe}, \qquad \text{(ii) } \lim_{x \to a} f(x) \text{ existe}, \qquad \text{(iii) } \lim_{x \to a} f(x) = f(a)
   $$
2. **Condición (i)**: $f(2) = 5$ (tramo del medio).
3. **Condición (ii)**: límites laterales.

   $$
   \lim_{x \to 2^-} \left(x^2 + 1\right) = 5, \qquad \lim_{x \to 2^+} (3x - 1) = 5
   $$

   Son iguales, así que $\lim_{x \to 2} f(x) = 5$.
4. **Condición (iii)**: $\lim_{x \to 2} f(x) = 5 = f(2)$.
5. **Resumen**:

   | Condición | Valor | ¿Cumple? |
   | --- | --- | --- |
   | (i) $f(2)$ | $5$ | sí |
   | (ii) límite | $5$ | sí |
   | (iii) límite $= f(2)$ | $5 = 5$ | sí |

**Resultado final:** $f$ es continua en $x = 2$.
