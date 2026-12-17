---
titulo: "Área total de una rosa de cuatro pétalos"
tema: "integrales"
seccion: "coordenadas-polares"
dificultad: "intermedio"
metodo: "Simetría de los pétalos y área polar"
orden: 5
grafica:
  x: [-3.5, 3.5]
  y: [-2.2, 2.2]
  curvas:
    - expr: "2sen(2x)"
      etiqueta: 'r = 2\operatorname{sen} 2\theta'
      polar: true
  regiones:
    - arriba: "2sen(2x)"
      desde: 0
      hasta: 6.283185
      polar: true
  descripcion: "Rosa de cuatro pétalos r = 2 sen 2θ; cada pétalo se recorre en un intervalo de longitud π/2."
---

## Enunciado

Calcula el área total encerrada por la rosa $r = 2\operatorname{sen} 2\theta$.

## Solución

1. Pétalos: $r = 0 \iff \operatorname{sen} 2\theta = 0 \iff \theta = \frac{k\pi}{2}$. El primer pétalo corresponde a $0 \le \theta \le \frac{\pi}{2}$, con $r \ge 0$. La curva tiene $4$ pétalos iguales.
2. Área de un pétalo:

   $$
   A_1 = \frac{1}{2}\int_{0}^{\pi/2} 4\operatorname{sen}^2 2\theta\,d\theta = \int_{0}^{\pi/2} \left(1 - \cos 4\theta\right) d\theta
   $$

3. Calculamos: $A_1 = \left[\theta - \frac{\operatorname{sen} 4\theta}{4}\right]_{0}^{\pi/2} = \frac{\pi}{2}$.
4. Área total: $A = 4 \cdot \frac{\pi}{2} = 2\pi$.

**Resultado final:** $A = 2\pi$ unidades cuadradas.
