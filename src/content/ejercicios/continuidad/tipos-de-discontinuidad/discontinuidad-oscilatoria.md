---
titulo: "Discontinuidad oscilatoria"
tema: "continuidad"
seccion: "tipos-de-discontinuidad"
dificultad: "intermedio"
metodo: "Criterio de sucesiones"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-1, 1]
  y: [-1.5, 1.5]
  curvas:
    - expr: "sen(1/x)"
      muestras: 3000
      etiqueta: 'f(x) = \operatorname{sen}\left(\tfrac{1}{x}\right)'
      desde: -1
      hasta: -0.05
    - expr: "sen(1/x)"
      muestras: 3000
      estilo: "principal"
      desde: 0.05
      hasta: 1
  puntos:
    - x: 0
      y: 0
      etiqueta: 'f(0) = 0'
  descripcion: "sen(1/x) oscila infinitas veces entre −1 y 1 cerca de 0; no hay límite lateral, así que la discontinuidad es esencial (oscilatoria)."
---

## Enunciado

Sea $f(x) = \operatorname{sen}\left(\dfrac{1}{x}\right)$ para $x \neq 0$ y $f(0) = 0$. Clasifica la discontinuidad en $x = 0$.

## Solución

1. **Criterio de sucesiones**: si $f$ fuera continua en $0$, toda sucesión $x_n \to 0$ con $x_n \neq 0$ cumpliría $f(x_n) \to f(0) = 0$.
2. **Dos sucesiones que tienden a $0$**:

   | Sucesión | $\frac{1}{x_n}$ | $f(x_n)$ |
   | --- | --- | --- |
   | $x_n = \frac{1}{n\pi}$ | $n\pi$ | $\operatorname{sen}(n\pi) = 0$ |
   | $y_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$ | $\frac{\pi}{2} + 2n\pi$ | $1$ |

3. **Conclusión**: dan límites distintos ($0$ y $1$), así que el límite en $0$ no existe (ni siquiera los laterales).
4. **Tipo**: en cualquier intervalo alrededor de $0$ la función recorre todo $[-1, 1]$, sin acercarse a un número ni a $\pm\infty$: discontinuidad **oscilatoria** (esencial).

**Resultado final:** Discontinuidad oscilatoria (esencial) en $x = 0$.
