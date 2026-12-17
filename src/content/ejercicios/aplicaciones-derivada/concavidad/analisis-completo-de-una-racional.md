---
titulo: "Análisis completo de una función racional"
tema: "aplicaciones-derivada"
seccion: "concavidad"
dificultad: "avanzado"
metodo: "Dominio, simetría, asíntotas, primera y segunda derivada"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-4, 4]
  y: [-5, 5]
  curvas:
    - expr: "x^2/(x^2 - 1)"
      etiqueta: 'f(x) = \dfrac{x^2}{x^2 - 1}'
    - expr: "1"
      estilo: "referencia"
  puntos:
    - { x: 0, y: 0, etiqueta: "(0, 0)" }
  descripcion: "Tres ramas separadas por las asíntotas verticales x = -1 y x = 1, con asíntota horizontal y = 1 (punteada) y máximo local en el origen."
---

## Enunciado

Haz el análisis completo de $f(x) = \dfrac{x^2}{x^2 - 1}$: dominio, simetría, asíntotas, crecimiento, extremos y concavidad.

## Solución

1. **Dominio y simetría**: el denominador se anula en $x = \pm 1$, así que el dominio es $\mathbb{R} \setminus \{-1, 1\}$. Como $f(-x) = f(x)$, es par (simétrica respecto del eje $y$). Solo corta los ejes en $(0, 0)$.
2. **Asíntotas**:
   - Verticales $x = \pm 1$: el denominador es $0$ y el numerador vale $1 \neq 0$.
   - Horizontal $y = 1$, porque $\lim_{x \to \pm\infty} \frac{x^2}{x^2 - 1} = 1$.
3. **Crecimiento** (cociente):

   $$
   f'(x) = \frac{2x\left(x^2 - 1\right) - x^2 \cdot 2x}{\left(x^2 - 1\right)^2} = \frac{-2x}{\left(x^2 - 1\right)^2}
   $$

   | Intervalo | $(-\infty, -1)$ | $(-1, 0)$ | $(0, 1)$ | $(1, \infty)$ |
   | --- | --- | --- | --- | --- |
   | $f'(x)$ | $+$ | $+$ | $-$ | $-$ |
   | $f$ | crece | crece | decrece | decrece |

   Máximo local en $(0, 0)$.
4. **Concavidad**:

   $$
   f''(x) = \frac{6x^2 + 2}{\left(x^2 - 1\right)^3}
   $$

   El numerador es siempre positivo; el signo lo da $\left(x^2 - 1\right)^3$: positivo (hacia arriba) si $|x| > 1$ y negativo (hacia abajo) si $|x| < 1$.
5. **Inflexiones**: no hay. La concavidad cambia en $x = \pm 1$, pero esos puntos no pertenecen al dominio.

**Resultado final:** Par; asíntotas $x = \pm 1$ e $y = 1$; máximo local $(0, 0)$; cóncava hacia abajo en $(-1, 1)$ y hacia arriba en $|x| > 1$; sin puntos de inflexión.
