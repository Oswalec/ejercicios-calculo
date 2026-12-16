---
titulo: "Extremos de una función racional"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Prueba de la primera derivada"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-5, 5]
  y: [-0.8, 0.8]
  curvas:
    - expr: "x/(x^2 + 1)"
      etiqueta: 'f(x) = \dfrac{x}{x^2 + 1}'
  puntos:
    - x: -1
      y: -0.5
      etiqueta: '(−1, −1/2)'
    - x: 1
      y: 0.5
      etiqueta: '(1, 1/2)'
  descripcion: "f(x) = x/(x² + 1) tiene un mínimo local en (−1, −1/2) y un máximo local en (1, 1/2), y tiende a 0 en ambos extremos."
---

## Enunciado

Halla los extremos locales de $f(x) = \dfrac{x}{x^2 + 1}$.

## Solución

1. Regla del cociente: $f'(x) = \frac{(x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}$.
2. $f'(x) = 0$ si $x = \pm 1$. El denominador es siempre positivo.
3. Signo de $1 - x^2$: negativo en $(-\infty, -1)$, positivo en $(-1, 1)$ y negativo en $(1, \infty)$.
4. Mínimo local en $x = -1$: $f(-1) = -\frac{1}{2}$. Máximo local en $x = 1$: $f(1) = \frac{1}{2}$.

**Resultado final:** Mínimo local $\left(-1, -\dfrac{1}{2}\right)$ y máximo local $\left(1, \dfrac{1}{2}\right)$.
