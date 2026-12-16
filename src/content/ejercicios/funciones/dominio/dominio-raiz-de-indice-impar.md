---
titulo: "Dominio con una raíz de índice impar"
tema: "funciones"
seccion: "dominio"
dificultad: "basico"
metodo: "Raíz impar definida en todo ℝ y denominador no nulo"
orden: 4
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-2, 7]
  marcas: [0, 5]
  filas:
    - etiqueta: "∛(x − 5): sin restricción"
      tramos:
          - {}
    - etiqueta: "x² + 1 ≠ 0: siempre"
      tramos:
          - {}
    - etiqueta: "Dom f = (−∞, ∞)"
      resultado: true
      tramos:
          - {}
  descripcion: "Recta numérica: ni la raíz cúbica ni el denominador x² + 1 imponen restricciones; el dominio es toda la recta real."
---

## Enunciado

Halla el dominio de

$$
f(x) = \frac{\sqrt[3]{x - 5}}{x^2 + 1}
$$

## Solución

1. La raíz cúbica (índice impar) está definida para todo número real, incluidos los negativos: $\sqrt[3]{x - 5}$ no impone restricción.
2. El denominador $x^2 + 1$ cumple $x^2 + 1 \ge 1 > 0$ para todo $x$, así que nunca se anula.
3. No hay ninguna restricción.

**Resultado final:** $\operatorname{Dom} f = \mathbb{R}$
