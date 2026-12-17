---
titulo: "Movimiento rectilíneo: reposo y sentido del movimiento"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Signo de la velocidad"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-0.3, 5]
  y: [-1, 8]
  curvas:
    - expr: "x^3 - 6x^2 + 9x"
      etiqueta: 's(t) = t^3 - 6t^2 + 9t'
      desde: 0
  puntos:
    - x: 1
      y: 4
      etiqueta: 't = 1'
    - x: 3
      y: 0
      etiqueta: 't = 3'
  descripcion: "La posición s(t) = t³ − 6t² + 9t sube hasta t = 1, baja hasta t = 3 (la partícula retrocede) y luego vuelve a subir."
---

## Enunciado

Con $s(t) = t^3 - 6t^2 + 9t$ (metros, $t \ge 0$ en segundos), determina cuándo la partícula está en reposo y en qué intervalos se mueve hacia adelante o hacia atrás.

## Solución

1. La partícula está en reposo cuando $v(t) = 0$, avanza cuando $v(t) > 0$ y retrocede cuando $v(t) < 0$.
2. Velocidad factorizada:

   $$
   v(t) = s'(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)
   $$

3. **Reposo**: $v(t) = 0$ en $t = 1$ y $t = 3$ segundos.
4. **Signo de $v$** en cada intervalo (probando un valor en cada uno):

   | Intervalo | $t$ de prueba | $v(t)$ | Movimiento |
   | --- | --- | --- | --- |
   | $[0, 1)$ | $0$ | $9 > 0$ | avanza |
   | $(1, 3)$ | $2$ | $-3 < 0$ | retrocede |
   | $(3, \infty)$ | $4$ | $9 > 0$ | avanza |

5. Posiciones donde cambia de sentido: $s(1) = 1 - 6 + 9 = 4$ m y $s(3) = 27 - 54 + 27 = 0$ m.

**Resultado final:** Reposo en $t = 1$ y $t = 3$ s; retrocede en $(1, 3)$ y avanza en $[0, 1)$ y en $(3, \infty)$.
