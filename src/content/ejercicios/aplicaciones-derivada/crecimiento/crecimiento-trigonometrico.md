---
titulo: "Crecimiento de x − 2 sen x en un período"
tema: "aplicaciones-derivada"
seccion: "crecimiento"
dificultad: "intermedio"
metodo: "Signo de la primera derivada"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-0.3, 6.6]
  y: [-1.5, 7.5]
  curvas:
    - expr: "x - 2sen(x)"
      etiqueta: 'f(x) = x - 2\operatorname{sen} x'
      desde: 0
      hasta: 6.283185
  puntos:
    - x: 1.0472
      y: -0.6849
      etiqueta: 'mín'
    - x: 5.236
      y: 6.968
      etiqueta: 'máx'
  descripcion: "En [0, 2π], f(x) = x − 2 sen x decrece hasta π/3, crece hasta 5π/3 y vuelve a decrecer."
---

## Enunciado

Estudia el crecimiento de $f(x) = x - 2\operatorname{sen} x$ en $[0, 2\pi]$ y halla sus extremos locales.

## Solución

1. Derivamos e igualamos a $0$:

   $$
   f'(x) = 1 - 2\cos x = 0 \iff \cos x = \frac{1}{2}
   $$

   En $[0, 2\pi]$: $x = \frac{\pi}{3}$ y $x = \frac{5\pi}{3}$.
2. Tabla de signos, probando un valor en cada intervalo:

   | Intervalo | $x$ de prueba | $f'(x)$ | $f$ |
   | --- | --- | --- | --- |
   | $\left(0, \frac{\pi}{3}\right)$ | $0$ | $1 - 2 = -1$ | decrece |
   | $\left(\frac{\pi}{3}, \frac{5\pi}{3}\right)$ | $\pi$ | $1 + 2 = 3$ | crece |
   | $\left(\frac{5\pi}{3}, 2\pi\right)$ | $2\pi$ | $1 - 2 = -1$ | decrece |

3. En $\frac{\pi}{3}$, $f'$ pasa de $-$ a $+$: **mínimo local**, $f\left(\frac{\pi}{3}\right) = \frac{\pi}{3} - 2 \cdot \frac{\sqrt{3}}{2} = \frac{\pi}{3} - \sqrt{3} \approx -0.685$.
4. En $\frac{5\pi}{3}$, $f'$ pasa de $+$ a $-$: **máximo local**, $f\left(\frac{5\pi}{3}\right) = \frac{5\pi}{3} - 2\left(-\frac{\sqrt{3}}{2}\right) = \frac{5\pi}{3} + \sqrt{3} \approx 6.968$.

**Resultado final:** Mínimo local $\dfrac{\pi}{3} - \sqrt{3}$ en $x = \dfrac{\pi}{3}$; máximo local $\dfrac{5\pi}{3} + \sqrt{3}$ en $x = \dfrac{5\pi}{3}$.
