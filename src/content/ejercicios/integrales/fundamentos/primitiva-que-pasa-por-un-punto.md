---
titulo: "La primitiva que pasa por un punto dado"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Familia de primitivas y determinación de la constante"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-0.5, 6.5]
  y: [-2, 4]
  curvas:
    - expr: "sen(x) - 1"
      estilo: "referencia"
    - expr: "sen(x)"
      estilo: "referencia"
    - expr: "sen(x) + 1"
      estilo: "referencia"
    - expr: "sen(x) + 2"
      etiqueta: 'F(x) = \operatorname{sen} x + 2'
      estilo: "principal"
  puntos:
    - x: 1.5708
      y: 3
      etiqueta: '(π/2, 3)'
  descripcion: "Las primitivas de cos x son sen x + C (punteadas, una por cada valor de C); solo la de C = 2 pasa por el punto (π/2, 3)."
---

## Enunciado

Halla la primitiva de $f(x) = \cos x$ cuya gráfica pasa por el punto $\left(\dfrac{\pi}{2}, 3\right)$.

## Solución

1. Todas las primitivas de $\cos x$ son $F(x) = \operatorname{sen} x + C$, porque $(\operatorname{sen} x)' = \cos x$.
2. Imponemos $F\left(\frac{\pi}{2}\right) = 3$: $\operatorname{sen}\frac{\pi}{2} + C = 1 + C = 3$.
3. Entonces $C = 2$.

**Resultado final:** $F(x) = \operatorname{sen} x + 2$
