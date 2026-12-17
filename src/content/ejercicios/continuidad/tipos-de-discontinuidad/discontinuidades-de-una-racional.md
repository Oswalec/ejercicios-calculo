---
titulo: "Todas las discontinuidades de una función racional"
tema: "continuidad"
seccion: "tipos-de-discontinuidad"
dificultad: "intermedio"
metodo: "Factorización y límite en cada cero del denominador"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-7, 5]
  y: [-6, 6]
  curvas:
    - expr: "(x^2 - x - 2)/(x^2 - 4)"
      etiqueta: 'f(x) = \dfrac{x^2 - x - 2}{x^2 - 4}'
    - expr: "1"
      estilo: "referencia"
  segmentos:
    - de: [-2, -6]
      a: [-2, 6]
      estilo: "referencia"
  puntos:
    - x: 2
      y: 0.75
      etiqueta: '(2, 3/4)'
      abierto: true
  descripcion: "Tras simplificar, f(x) = (x + 1)/(x + 2): hueco en (2, 3/4) (removible) y asíntota vertical en x = −2 (infinita)."
---

## Enunciado

Halla y clasifica las discontinuidades de

$$
f(x) = \frac{x^2 - x - 2}{x^2 - 4}
$$

## Solución

1. **Dónde buscar**: una racional es continua en su dominio, así que las discontinuidades están donde se anula el denominador:

   $$
   x^2 - 4 = 0 \implies x = 2 \ \text{o} \ x = -2
   $$

2. **Factorizamos y simplificamos**:

   $$
   f(x) = \frac{(x - 2)(x + 1)}{(x - 2)(x + 2)} = \frac{x + 1}{x + 2}, \qquad x \neq 2
   $$

3. **Clasificación**:

   | Punto | Forma al sustituir | Límite | Tipo |
   | --- | --- | --- | --- |
   | $x = 2$ | $\frac{0}{0}$ | $\frac{3}{4}$ | removible |
   | $x = -2$ | $\frac{-1}{0}$ | $\pm\infty$ | infinita |

4. **En $x = -2$**: con $x + 1 \to -1$, por la izquierda ($x + 2 < 0$) da $+\infty$ y por la derecha ($x + 2 > 0$) da $-\infty$.
5. Regla práctica: si el factor se cancela, la discontinuidad es removible; si queda en el denominador, es infinita.

**Resultado final:** Removible en $x = 2$ (límite $\frac{3}{4}$) e infinita en $x = -2$.
