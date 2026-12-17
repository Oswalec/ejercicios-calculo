---
titulo: "Longitud de un arco de cicloide"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "avanzado"
metodo: "Longitud de arco paramétrica e identidad del ángulo mitad"
orden: 9
grafica:
  x: [-0.5, 6.8]
  y: [-0.5, 4.05]
  curvas:
    - expr: "1 - cos(x)"
      exprX: "x - sen(x)"
      etiqueta: 'x = t - \operatorname{sen} t,\ y = 1 - \cos t'
      desde: 0
      hasta: 6.283185
  puntos:
    - x: 0
      y: 0
      etiqueta: 't = 0'
    - x: 3.1416
      y: 2
      etiqueta: 't = π'
    - x: 6.2832
      y: 0
      etiqueta: 't = 2π'
  descripcion: "Un arco de la cicloide x = t − sen t, y = 1 − cos t (0 ≤ t ≤ 2π): la curva que traza un punto de una rueda de radio 1 al rodar una vuelta."
---

## Enunciado

Calcula la longitud de un arco de la cicloide $x = t - \operatorname{sen} t$, $y = 1 - \cos t$, con $0 \le t \le 2\pi$.

## Solución

1. Derivadas: $\frac{dx}{dt} = 1 - \cos t$ y $\frac{dy}{dt} = \operatorname{sen} t$.
2. Radicando: $(1 - \cos t)^2 + \operatorname{sen}^2 t = 1 - 2\cos t + \cos^2 t + \operatorname{sen}^2 t = 2 - 2\cos t$.
3. Ángulo mitad: $1 - \cos t = 2\operatorname{sen}^2\frac{t}{2}$, así que $\sqrt{2 - 2\cos t} = 2\left|\operatorname{sen}\frac{t}{2}\right|$. En $[0, 2\pi]$, $\frac{t}{2} \in [0, \pi]$ y $\operatorname{sen}\frac{t}{2} \ge 0$.
4. Longitud:

   $$
   L = \int_{0}^{2\pi} 2\operatorname{sen}\frac{t}{2}\,dt = \left[-4\cos\frac{t}{2}\right]_{0}^{2\pi} = -4\cos\pi + 4\cos 0 = 8
   $$

**Resultado final:** $L = 8$ unidades (cuatro veces el diámetro de la rueda).
