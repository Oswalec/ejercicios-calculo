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

1. **Raíz de índice impar**: $\sqrt[3]{u}$ está definida para todo real, incluidos los negativos (por ejemplo, $\sqrt[3]{-8} = -2$). El numerador no impone restricción.
2. **Denominador**: para todo $x$,

   $$
   x^2 + 1 \ge 0 + 1 = 1 > 0
   $$

   así que nunca se anula.
3. **Conclusión**: no hay ninguna restricción; el dominio es todo $\mathbb{R}$.

**Resultado final:** $\operatorname{Dom} f = \mathbb{R}$
