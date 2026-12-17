---
titulo: "Prueba de la primera derivada con un punto crítico que no es extremo"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "intermedio"
metodo: "Prueba de la primera derivada"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-1.5, 4.5]
  y: [-30, 10]
  curvas:
    - expr: "x^4 - 4x^3"
      etiqueta: 'f(x) = x^4 - 4x^3'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 3
      y: -27
      etiqueta: 'mín (3, −27)'
  descripcion: "f(x) = x⁴ − 4x³ tiene un mínimo local en (3, −27); en x = 0 la derivada se anula pero no cambia de signo, así que no hay extremo."
---

## Enunciado

Halla y clasifica los extremos locales de $f(x) = x^4 - 4x^3$.

## Solución

1. Prueba de la primera derivada: en un número crítico $c$, si $f'$ pasa de $-$ a $+$ hay un mínimo local; si pasa de $+$ a $-$, un máximo local; si no cambia de signo, no hay extremo.
2. Derivamos y factorizamos:

   $$
   f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)
   $$

   Números críticos: $x = 0$ y $x = 3$.
3. Tabla de signos ($4x^2 \ge 0$, así que el signo lo da $x - 3$):

   | Intervalo | $4x^2$ | $x - 3$ | $f'(x)$ | $f$ |
   | --- | --- | --- | --- | --- |
   | $(-\infty, 0)$ | $+$ | $-$ | $-$ | decrece |
   | $(0, 3)$ | $+$ | $-$ | $-$ | decrece |
   | $(3, \infty)$ | $+$ | $+$ | $+$ | crece |

4. En $x = 3$, $f'$ pasa de $-$ a $+$: **mínimo local**, con $f(3) = 81 - 108 = -27$.
5. En $x = 0$, $f'$ no cambia de signo: **no hay extremo**, aunque $f'(0) = 0$.

**Resultado final:** Mínimo local $f(3) = -27$; en $x = 0$ no hay extremo.
