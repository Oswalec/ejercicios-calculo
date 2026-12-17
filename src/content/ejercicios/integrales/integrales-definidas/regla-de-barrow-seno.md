---
titulo: "Regla de Barrow: área bajo un arco de seno"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "basico"
metodo: "Regla de Barrow"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3.6]
  y: [-0.3, 1.3]
  curvas:
    - expr: "sen(x)"
      desde: 0
      hasta: 3.14159
      etiqueta: 'y = \operatorname{sen} x,\ 0 \le x \le \pi'
  descripcion: "Un arco de la curva seno entre 0 y π, por encima del eje x; el área bajo él es 2."
---

## Enunciado

Calcula $\displaystyle \int_{0}^{\pi} \operatorname{sen} x\,dx$ e interprétalo.

## Solución

1. Regla de Barrow: si $F' = f$ en $[a, b]$,

   $$
   \int_{a}^{b} f(x)\,dx = F(b) - F(a)
   $$

2. Una primitiva de $\operatorname{sen} x$ es $F(x) = -\cos x$, porque $(-\cos x)' = \operatorname{sen} x$.
3. Evaluamos, con $\cos\pi = -1$ y $\cos 0 = 1$:

   $$
   \int_{0}^{\pi} \operatorname{sen} x\,dx = \Big[-\cos x\Big]_{0}^{\pi} = -\cos\pi - \left(-\cos 0\right) = 1 + 1 = 2
   $$

4. Interpretación: como $\operatorname{sen} x \ge 0$ en $[0, \pi]$, el resultado es el área bajo un arco de la curva seno.

**Resultado final:** $\displaystyle \int_{0}^{\pi} \operatorname{sen} x\,dx = 2$
