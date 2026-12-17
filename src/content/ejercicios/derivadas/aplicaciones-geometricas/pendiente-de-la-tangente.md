---
titulo: "Pendiente de la recta tangente a una raíz"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "basico"
metodo: "Derivada como pendiente de la tangente"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-0.5, 8]
  y: [-0.5, 4]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'f(x) = \sqrt{x}'
      desde: 0
    - expr: "0.25x + 1"
      etiqueta: 'y = \tfrac{1}{4}x + 1'
      estilo: "referencia"
  puntos:
    - x: 4
      y: 2
      etiqueta: '(4, 2)'
  descripcion: "La tangente a y = √x en (4, 2) tiene pendiente 1/4."
---

## Enunciado

Halla la pendiente de la recta tangente a $f(x) = \sqrt{x}$ en el punto de abscisa $x = 4$.

## Solución

1. Interpretación geométrica: la pendiente de la recta tangente en $x = a$ es $f'(a)$.
2. Derivamos con la regla de la potencia ($\sqrt{x} = x^{1/2}$):

   $$
   f'(x) = \frac{1}{2}x^{-1/2} = \frac{1}{2\sqrt{x}}, \qquad x > 0
   $$

3. Evaluamos en $a = 4$:

   $$
   f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{4}
   $$

4. El punto de tangencia es $(4, f(4)) = (4, 2)$.

**Resultado final:** La pendiente es $\dfrac{1}{4}$ (en el punto $(4, 2)$).
