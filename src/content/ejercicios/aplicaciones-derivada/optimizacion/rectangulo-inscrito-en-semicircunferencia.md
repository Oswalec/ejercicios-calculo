---
titulo: "Rectángulo inscrito en una semicircunferencia"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "avanzado"
metodo: "Modelación geométrica y maximización de una función auxiliar"
orden: 8
grafica:
  x: [-6.5, 6.5]
  y: [-1, 7.1]
  curvas:
    - expr: "sqrt(25 - x^2)"
      etiqueta: 'y = \sqrt{25 - x^2}'
      desde: -5
      hasta: 5
  segmentos:
    - de: [-3, 0]
      a: [-3, 4]
      estilo: "secundaria"
    - de: [-3, 4]
      a: [3, 4]
      estilo: "secundaria"
    - de: [3, 4]
      a: [3, 0]
      estilo: "secundaria"
    - de: [-3, 0]
      a: [3, 0]
      estilo: "secundaria"
  puntos:
    - x: 3
      y: 4
      etiqueta: '(x, √(25 − x²))'
  descripcion: "Rectángulo inscrito en la semicircunferencia, con base sobre el eje x: sus vértices son (±x, 0) y (±x, √(25 − x²)); la base mide 2x y la altura √(25 − x²)."
---

## Enunciado

Halla el rectángulo de área máxima inscrito en la semicircunferencia $y = \sqrt{25 - x^2}$, con un lado sobre el eje $x$.

## Solución

1. **Variables**: por simetría, los vértices son $(\pm x, 0)$ y $\left(\pm x, \sqrt{25 - x^2}\right)$, con $0 < x < 5$. La base mide $2x$ y la altura $\sqrt{25 - x^2}$.
2. **Función objetivo**:

   $$
   A(x) = 2x\sqrt{25 - x^2}
   $$

3. **Simplificación**: como $A > 0$, maximizar $A$ equivale a maximizar $A^2 = 4x^2\left(25 - x^2\right)$. Con $u = x^2 \in (0, 25)$:

   $$
   h(u) = 4\left(25u - u^2\right)
   $$

4. **Punto crítico**:

   $$
   h'(u) = 4(25 - 2u) = 0 \implies u = \frac{25}{2}
   $$

5. **Verificación**: $h''(u) = -8 < 0$: máximo.
6. **Respuesta**: $x = \sqrt{\frac{25}{2}} = \frac{5}{\sqrt{2}}$, así que la base es $2x = 5\sqrt{2}$ y la altura $\sqrt{25 - \frac{25}{2}} = \frac{5}{\sqrt{2}}$. Área: $5\sqrt{2} \cdot \frac{5}{\sqrt{2}} = 25$.

**Resultado final:** Base $5\sqrt{2}$ y altura $\dfrac{5}{\sqrt{2}}$; área máxima $25$.
