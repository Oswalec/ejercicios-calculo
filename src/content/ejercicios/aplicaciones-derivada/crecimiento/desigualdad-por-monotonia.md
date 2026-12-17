---
titulo: "Demostrar una desigualdad con la derivada"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "avanzado"
metodo: "Mínimo absoluto de una función auxiliar"
orden: 10
grafica:
  x: [-3, 2.2]
  y: [-2, 5]
  curvas:
    - expr: "e^x"
      etiqueta: 'y = e^{x}'
    - expr: "1 + x"
      etiqueta: 'y = 1 + x'
      estilo: "secundaria"
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
  descripcion: "La curva y = eˣ queda siempre por encima de su recta tangente y = 1 + x; solo se tocan en (0, 1)."
---

## Enunciado

Demuestra que $e^{x} \ge 1 + x$ para todo $x \in \mathbb{R}$.

## Solución

1. Estrategia: pasamos todo a un lado y estudiamos la función diferencia

   $$
   g(x) = e^{x} - 1 - x
   $$

   Hay que probar que $g(x) \ge 0$ para todo $x$, es decir, que su mínimo es $\ge 0$.
2. Derivada: $g'(x) = e^{x} - 1$, que se anula solo en $x = 0$.
3. Tabla de signos:

   | Intervalo | $e^{x}$ | $g'(x) = e^{x} - 1$ | $g$ |
   | --- | --- | --- | --- |
   | $(-\infty, 0)$ | $< 1$ | $-$ | decrece |
   | $(0, \infty)$ | $> 1$ | $+$ | crece |

4. Entonces $g$ tiene su mínimo absoluto en $x = 0$: $g(0) = 1 - 1 - 0 = 0$.
5. Por lo tanto $g(x) \ge 0$ para todo $x$, es decir, $e^{x} \ge 1 + x$, con igualdad solo en $x = 0$.
6. Geométricamente, la recta $y = 1 + x$ es la tangente a $y = e^{x}$ en $x = 0$ y queda por debajo de la curva (ver gráfica).

**Resultado final:** $e^{x} \ge 1 + x$ para todo $x$, con igualdad solo en $x = 0$.
