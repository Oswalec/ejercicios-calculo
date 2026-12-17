---
titulo: "La tangente cerca de π/2"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Análisis del signo del coseno"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-0.5, 4.5]
  y: [-6, 6]
  curvas:
    - expr: "tan(x)"
      etiqueta: 'y = \tan x'
  segmentos:
    - de: [1.570796, -6]
      a: [1.570796, 6]
      estilo: "referencia"
  descripcion: "tan x sube a +∞ por la izquierda de π/2 y viene de −∞ por la derecha; x = π/2 es una asíntota vertical."
---

## Enunciado

Calcula los límites laterales en $x = \frac{\pi}{2}$ de

$$
f(x) = \tan x
$$

## Solución

1. **Escribimos** la tangente como cociente:

   $$
   \tan x = \frac{\operatorname{sen} x}{\cos x}
   $$

   En $x = \frac{\pi}{2}$: $\operatorname{sen}\frac{\pi}{2} = 1$ y $\cos\frac{\pi}{2} = 0$. Es de la forma $\frac{1}{0}$.
2. **Signo del coseno** a cada lado:

   | Lado | Cuadrante | $\operatorname{sen} x$ | $\cos x$ | $\tan x$ |
   | --- | --- | --- | --- | --- |
   | $x \to \frac{\pi}{2}^-$ | primero | $\to 1$ | $\to 0^+$ | $\to +\infty$ |
   | $x \to \frac{\pi}{2}^+$ | segundo | $\to 1$ | $\to 0^-$ | $\to -\infty$ |

3. **Conclusión**: los laterales son infinitos de distinto signo; la recta $x = \frac{\pi}{2}$ es una asíntota vertical de la tangente.

**Resultado final:** $\displaystyle \lim_{x \to \pi/2^-} \tan x = +\infty$ y $\displaystyle \lim_{x \to \pi/2^+} \tan x = -\infty$
