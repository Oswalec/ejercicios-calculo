---
titulo: "Intersecciones de una función racional con los ejes"
tema: "funciones"
seccion: "conceptos-fundamentales"
dificultad: "basico"
metodo: "Evaluación en x = 0 y resolución de f(x) = 0"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-6, 6]
  y: [-15, 10]
  curvas:
    - expr: "(x^2 - 9)/(x + 1)"
      etiqueta: 'f(x) = \dfrac{x^2 - 9}{x + 1}'
  segmentos:
    - de: [-1, -15]
      a: [-1, 10]
      estilo: "referencia"
  puntos:
    - x: 0
      y: -9
      etiqueta: '(0, −9)'
    - x: -3
      y: 0
      etiqueta: '(−3, 0)'
    - x: 3
      y: 0
      etiqueta: '(3, 0)'
  descripcion: "La gráfica corta al eje y en (0, −9) y al eje x en (−3, 0) y (3, 0); en x = −1 hay una asíntota vertical (punteada)."
---

## Enunciado

Halla las intersecciones con los ejes coordenados de

$$
f(x) = \frac{x^2 - 9}{x + 1}
$$

## Solución

1. Dominio: $x + 1 \neq 0$, es decir, $\operatorname{Dom} f = \mathbb{R} \setminus \{-1\}$.
2. Eje $y$: se evalúa en $x = 0$, que pertenece al dominio: $f(0) = \frac{-9}{1} = -9$. El punto es $(0, -9)$.
3. Eje $x$: se resuelve $f(x) = 0$. Una fracción vale cero cuando su numerador vale cero y su denominador no: $x^2 - 9 = 0$, de donde $x = 3$ o $x = -3$.
4. Ambos valores pertenecen al dominio (son distintos de $-1$). Los puntos son $(3, 0)$ y $(-3, 0)$.

**Resultado final:** Corta al eje $y$ en $(0, -9)$ y al eje $x$ en $(-3, 0)$ y $(3, 0)$.
