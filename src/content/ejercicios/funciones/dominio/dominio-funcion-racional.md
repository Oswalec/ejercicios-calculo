---
titulo: "Dominio de una función racional"
tema: "funciones"
seccion: "dominio"
dificultad: "basico"
metodo: "Exclusión de los ceros del denominador"
orden: 1
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [0, 5]
  marcas: [2, 3]
  filas:
    - etiqueta: "x − 2 ≠ 0  ⇒  x ≠ 2"
      tramos:
          - {}
      excluye: [2]
    - etiqueta: "x − 3 ≠ 0  ⇒  x ≠ 3"
      tramos:
          - {}
      excluye: [3]
    - etiqueta: "Dom f:  x ≠ 2 y x ≠ 3"
      resultado: true
      tramos:
          - {}
      excluye: [2, 3]
  descripcion: "Recta numérica: cada factor del denominador quita un punto; el dominio es toda la recta salvo los huecos en 2 y 3."
---

## Enunciado

Halla el dominio de

$$
f(x) = \frac{2x + 1}{x^2 - 5x + 6}
$$

## Solución

1. Una función racional está definida para todo real excepto donde el denominador se anula.
2. Resolvemos $x^2 - 5x + 6 = 0$: factorizando, $(x - 2)(x - 3) = 0$, de donde $x = 2$ o $x = 3$.
3. El numerador no impone ninguna restricción.
4. Excluimos $2$ y $3$ de $\mathbb{R}$.

**Resultado final:** $\operatorname{Dom} f = \mathbb{R} \setminus \{2, 3\}$
