---
titulo: "Máximo local de x·e^(−x)"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "intermedio"
metodo: "Prueba de la primera derivada"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-1, 5]
  y: [-1.5, 0.6]
  curvas:
    - expr: "x e^(-x)"
      etiqueta: 'f(x) = xe^{-x}'
  puntos:
    - x: 1
      y: 0.3679
      etiqueta: 'máx (1, 1/e)'
  descripcion: "f(x) = x e^(−x) crece hasta x = 1 y luego decrece hacia 0: su único extremo local es el máximo (1, 1/e)."
---

## Enunciado

Halla los extremos locales de $f(x) = xe^{-x}$.

## Solución

1. Derivamos con la regla del producto ($u = x$, $v = e^{-x}$, $v' = -e^{-x}$) y factorizamos:

   $$
   f'(x) = 1 \cdot e^{-x} + x\left(-e^{-x}\right) = e^{-x}(1 - x)
   $$

2. Número crítico: $e^{-x} > 0$ siempre, así que $f'(x) = 0$ solo si $x = 1$.
3. Tabla de signos:

   | Intervalo | $e^{-x}$ | $1 - x$ | $f'(x)$ | $f$ |
   | --- | --- | --- | --- | --- |
   | $(-\infty, 1)$ | $+$ | $+$ | $+$ | crece |
   | $(1, \infty)$ | $+$ | $-$ | $-$ | decrece |

4. $f'$ pasa de $+$ a $-$ en $x = 1$: **máximo local**, con $f(1) = e^{-1} = \frac{1}{e}$. No hay otros puntos críticos.

**Resultado final:** Máximo local en $\left(1, \dfrac{1}{e}\right)$.
