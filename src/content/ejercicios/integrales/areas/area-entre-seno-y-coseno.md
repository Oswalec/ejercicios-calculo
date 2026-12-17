---
titulo: "Área entre las curvas seno y coseno"
tema: "integrales"
seccion: "areas"
dificultad: "intermedio"
metodo: "Área entre curvas trigonométricas"
orden: 7
grafica:
  x: [0, 4.5]
  y: [-1.5, 1.5]
  curvas:
    - expr: "sen(x)"
      etiqueta: 'y = \operatorname{sen} x'
    - expr: "cos(x)"
      etiqueta: 'y = \cos x'
  regiones:
    - arriba: "sen(x)"
      abajo: "cos(x)"
      desde: 0.785398
      hasta: 3.926991
  puntos:
    - x: 0.7854
      y: 0.7071
      etiqueta: 'π/4'
    - x: 3.927
      y: -0.7071
      etiqueta: '5π/4'
  descripcion: "Región sombreada entre y = sen x (arriba) e y = cos x (abajo), desde su corte en x = π/4 hasta el siguiente corte en x = 5π/4."
---

## Enunciado

Calcula el área de la región encerrada por las curvas $y = \operatorname{sen} x$ e $y = \cos x$ entre dos puntos de corte consecutivos, $x = \dfrac{\pi}{4}$ y $x = \dfrac{5\pi}{4}$.

## Solución

1. Cortes: $\operatorname{sen} x = \cos x \iff \tan x = 1$, que en el intervalo da $x = \frac{\pi}{4}$ y $x = \frac{5\pi}{4}$.
2. Curva superior: en $x = \frac{\pi}{2}$, $\operatorname{sen} x = 1 > 0 = \cos x$. Entonces $\operatorname{sen} x \ge \cos x$ en $\left[\frac{\pi}{4}, \frac{5\pi}{4}\right]$.
3. Área:

   $$
   A = \int_{\pi/4}^{5\pi/4} \left(\operatorname{sen} x - \cos x\right) dx = \left[-\cos x - \operatorname{sen} x\right]_{\pi/4}^{5\pi/4}
   $$

4. En $x = \frac{5\pi}{4}$: $-\left(-\frac{\sqrt{2}}{2}\right) - \left(-\frac{\sqrt{2}}{2}\right) = \sqrt{2}$. En $x = \frac{\pi}{4}$: $-\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} = -\sqrt{2}$.
5. Restamos: $A = \sqrt{2} - \left(-\sqrt{2}\right) = 2\sqrt{2}$.

**Resultado final:** $A = 2\sqrt{2}$ unidades cuadradas.
