---
titulo: "Linealización de √(1 + x) y su error"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "intermedio"
metodo: "Linealización en a = 0 y comparación con el valor real"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-1, 1.5]
  y: [0, 2]
  curvas:
    - expr: "sqrt(1 + x)"
      etiqueta: 'y = \sqrt{1 + x}'
      desde: -1
    - expr: "1 + x/2"
      etiqueta: 'L(x) = 1 + \frac{x}{2}'
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
  descripcion: "La recta tangente L(x) = 1 + x/2 queda por encima de y = √(1 + x), porque la curva es cóncava hacia abajo; cerca de x = 0 casi coinciden."
---

## Enunciado

Halla la linealización de $f(x) = \sqrt{1 + x}$ en $a = 0$ y úsala para estimar $\sqrt{1.1}$ y $\sqrt{0.9}$. Compara con los valores reales $1.048809$ y $0.948683$, y explica el signo del error.

## Solución

1. **Linealización**: $f(0) = 1$ y $f'(x) = \frac{1}{2\sqrt{1 + x}}$, así que $f'(0) = \frac{1}{2}$ y

   $$
   L(x) = 1 + \frac{x}{2}
   $$

2. **Estimaciones y errores**:

   | Valor | $x$ | $L(x)$ | Valor real | Error absoluto |
   | --- | --- | --- | --- | --- |
   | $\sqrt{1.1}$ | $0.1$ | $1.05$ | $1.048809$ | $0.001191$ |
   | $\sqrt{0.9}$ | $-0.1$ | $0.95$ | $0.948683$ | $0.001317$ |

3. **Signo del error**: $f''(x) = -\frac{1}{4}(1 + x)^{-3/2} < 0$, así que $f$ es cóncava hacia abajo y la recta tangente queda por encima de la curva. Por eso las dos estimaciones son mayores que los valores reales.
4. **Tamaño del error**: crece al alejarse de $a = 0$; para $\lvert x \rvert \le 0.1$ es del orden de milésimas.

**Resultado final:** $L(x) = 1 + \dfrac{x}{2}$; $\sqrt{1.1} \approx 1.05$ y $\sqrt{0.9} \approx 0.95$, ambas por exceso.
