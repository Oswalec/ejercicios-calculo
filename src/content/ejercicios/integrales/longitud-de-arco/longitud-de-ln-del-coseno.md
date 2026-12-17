---
titulo: "Longitud de arco de y = ln(cos x)"
tema: "integrales"
seccion: "longitud-de-arco"
dificultad: "avanzado"
metodo: "Identidad pitagórica e integral de la secante"
orden: 5
grafica:
  x: [-0.3, 1.5]
  y: [-1.5, 0.3]
  curvas:
    - expr: "ln(cos(x))"
      estilo: "referencia"
      desde: -0.3
      hasta: 1.45
    - expr: "ln(cos(x))"
      etiqueta: 'y = \ln(\cos x)'
      estilo: "principal"
      desde: 0
      hasta: 0.785398
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 0.7854
      y: -0.3466
      etiqueta: 'x = π/4'
  descripcion: "Arco de y = ln(cos x) entre x = 0 y x = π/4 (tramo resaltado)."
---

## Enunciado

Calcula la longitud del arco de $y = \ln(\cos x)$ entre $x = 0$ y $x = \dfrac{\pi}{4}$.

## Solución

1. En $\left[0, \frac{\pi}{4}\right]$, $\cos x > 0$, así que la función está definida. Derivada: $y' = \frac{-\operatorname{sen} x}{\cos x} = -\tan x$.
2. Identidad pitagórica: $1 + (y')^2 = 1 + \tan^2 x = \sec^2 x$. Como $\sec x > 0$ en el intervalo, $\sqrt{\sec^2 x} = \sec x$.
3. Longitud:

   $$
   L = \int_{0}^{\pi/4} \sec x\,dx = \Big[\ln\left|\sec x + \tan x\right|\Big]_{0}^{\pi/4}
   $$

4. Evaluamos: $\ln\left(\sqrt{2} + 1\right) - \ln(1 + 0) = \ln\left(\sqrt{2} + 1\right)$.

**Resultado final:** $L = \ln\left(1 + \sqrt{2}\right) \approx 0.881$ unidades.
