---
titulo: "Área de un pétalo de una rosa de tres pétalos"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "intermedio"
metodo: "Límites de un pétalo y área polar"
orden: 4
grafica:
  x: [-1.8, 1.8]
  y: [-1.12, 1.12]
  curvas:
    - expr: "cos(3x)"
      estilo: "referencia"
      desde: 0
      hasta: 3.141593
      polar: true
    - expr: "cos(3x)"
      etiqueta: 'r = \cos 3\theta'
      estilo: "principal"
      desde: -0.523599
      hasta: 0.523599
      polar: true
  regiones:
    - arriba: "cos(3x)"
      desde: -0.523599
      hasta: 0.523599
      polar: true
  puntos:
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
  descripcion: "Rosa de tres pétalos r = cos 3θ (punteada); el pétalo sombreado corresponde a −π/6 ≤ θ ≤ π/6, donde r ≥ 0."
---

## Enunciado

Calcula el área de un pétalo de la rosa $r = \cos 3\theta$ y deduce el área total encerrada por la curva.

## Solución

1. Un pétalo empieza y termina en el polo: $r = 0 \iff \cos 3\theta = 0$. El pétalo que contiene a $\theta = 0$ va de $3\theta = -\frac{\pi}{2}$ a $3\theta = \frac{\pi}{2}$, es decir, $-\frac{\pi}{6} \le \theta \le \frac{\pi}{6}$.
2. Área del pétalo:

   $$
   A_1 = \frac{1}{2}\int_{-\pi/6}^{\pi/6} \cos^2 3\theta\,d\theta = \frac{1}{2}\int_{-\pi/6}^{\pi/6} \frac{1 + \cos 6\theta}{2}\,d\theta
   $$

3. Calculamos: $A_1 = \frac{1}{4}\left[\theta + \frac{\operatorname{sen} 6\theta}{6}\right]_{-\pi/6}^{\pi/6} = \frac{1}{4} \cdot \frac{\pi}{3} = \frac{\pi}{12}$ (los senos valen $0$ en $\pm\pi$).
4. La rosa tiene $3$ pétalos iguales: $A = 3 \cdot \frac{\pi}{12} = \frac{\pi}{4}$.

**Resultado final:** Un pétalo mide $\dfrac{\pi}{12}$ y la rosa completa $\dfrac{\pi}{4}$ unidades cuadradas.
