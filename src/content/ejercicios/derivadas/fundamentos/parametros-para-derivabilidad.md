---
titulo: "Parámetros para que una función sea derivable"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "avanzado"
metodo: "Continuidad e igualdad de derivadas laterales"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-1, 4]
  y: [-1, 10]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
      desde: -1
      hasta: 2
    - expr: "4x - 4"
      etiqueta: 'y = 4x - 4'
      desde: 2
      hasta: 4
  puntos:
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
  descripcion: "Con a = 4 y b = −4, la recta 4x − 4 es tangente a y = x² en (2, 4) y la unión no tiene pico."
---

## Enunciado

Halla $a$ y $b$ para que sea derivable en $\mathbb{R}$:

$$
f(x) = \begin{cases} x^2, & x \le 2 \\ ax + b, & x > 2 \end{cases}
$$

## Solución

1. Fuera de $x = 2$ cada tramo es un polinomio, derivable. En $x = 2$ se necesitan dos condiciones: continuidad e igualdad de derivadas laterales.
2. **Continuidad** en $x = 2$: $f(2) = 2^2 = 4$ y el límite por la derecha es $2a + b$. Condición:

   $$
   2a + b = 4
   $$

3. **Derivadas laterales**: por la izquierda, $(x^2)' = 2x$ vale $4$ en $x = 2$; por la derecha, $(ax + b)' = a$. Condición:

   $$
   a = 4
   $$

4. Resolvemos el sistema: $b = 4 - 2a = 4 - 8 = -4$.
5. Interpretación: la recta $y = 4x - 4$ es justamente la tangente a $y = x^2$ en $x = 2$, por eso los tramos empalman sin pico.

**Resultado final:** $a = 4$ y $b = -4$
