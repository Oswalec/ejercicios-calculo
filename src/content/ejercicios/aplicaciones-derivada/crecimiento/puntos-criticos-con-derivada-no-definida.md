---
titulo: "Números críticos donde la derivada no existe"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "intermedio"
metodo: "Definición de número crítico"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-2, 7]
  y: [-6, 4]
  curvas:
    - expr: "cbrt(x)^2 (x - 5)"
      etiqueta: 'f(x) = x^{2/3}(x - 5)'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 2
      y: -4.7622
      etiqueta: '(2, −3∛4)'
  descripcion: "f(x) = x^(2/3)(x − 5) tiene un pico en x = 0 (tangente vertical, derivada no definida) y una tangente horizontal en x = 2."
---

## Enunciado

Halla los números críticos de $f(x) = x^{2/3}(x - 5)$.

## Solución

1. Un número crítico es un $c$ del dominio con $f'(c) = 0$ o con $f'(c)$ no definida. El dominio es $\mathbb{R}$.
2. Escribimos $f(x) = x^{5/3} - 5x^{2/3}$ y derivamos: $f'(x) = \frac{5}{3}x^{2/3} - \frac{10}{3}x^{-1/3}$.
3. Factorizamos: $f'(x) = \frac{5}{3}x^{-1/3}(x - 2) = \frac{5(x - 2)}{3\sqrt[3]{x}}$.
4. $f'(x) = 0$ si $x = 2$; $f'(x)$ no existe en $x = 0$, que sí pertenece al dominio.

**Resultado final:** Números críticos: $x = 0$ (derivada no definida) y $x = 2$ (derivada nula).
