---
titulo: "Intervalos de crecimiento y decrecimiento"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "basico"
metodo: "Signo de la primera derivada"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-2.5, 2.5]
  y: [-3, 3]
  curvas:
    - expr: "x^3 - 3x"
      etiqueta: 'f(x) = x^3 - 3x'
  puntos:
    - { x: -1, y: 2, etiqueta: "(−1, 2)" }
    - { x: 1, y: -2, etiqueta: "(1, −2)" }
  descripcion: "La cúbica sube hasta (-1, 2), baja hasta (1, -2) y vuelve a subir."
---

## Enunciado

Determina los intervalos de crecimiento y decrecimiento de $f(x) = x^3 - 3x$.

## Solución

1. Criterio: si $f'(x) > 0$ en un intervalo, $f$ es creciente allí; si $f'(x) < 0$, es decreciente.
2. Derivamos y factorizamos:

   $$
   f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)
   $$

3. Puntos críticos: $f'(x) = 0$ en $x = -1$ y $x = 1$. Dividen la recta en tres intervalos.
4. Tabla de signos:

   | Intervalo | $x + 1$ | $x - 1$ | $f'(x)$ | $f$ |
   | --- | --- | --- | --- | --- |
   | $(-\infty, -1)$ | $-$ | $-$ | $+$ | crece |
   | $(-1, 1)$ | $+$ | $-$ | $-$ | decrece |
   | $(1, \infty)$ | $+$ | $+$ | $+$ | crece |

5. Conclusión: crece en $(-\infty, -1)$ y $(1, \infty)$, y decrece en $(-1, 1)$.

**Resultado final:** Creciente en $(-\infty, -1)$ y $(1, \infty)$; decreciente en $(-1, 1)$.
