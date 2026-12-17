---
titulo: "Dominio con varias restricciones simultáneas"
tema: "funciones"
seccion: "dominio"
dificultad: "avanzado"
metodo: "Intersección de las condiciones de cada término"
orden: 10
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-5, 7]
  marcas: [-3, 0, 4, 5]
  filas:
    - etiqueta: "√(x + 3):  x ≥ −3"
      tramos:
          - { desde: -3, cerrado: [true, false] }
    - etiqueta: "ln(5 − x):  x < 5"
      tramos:
          - { hasta: 5 }
    - etiqueta: "ln(5 − x) ≠ 0:  x ≠ 4"
      tramos:
          - {}
      excluye: [4]
    - etiqueta: "e^(1/x):  x ≠ 0"
      tramos:
          - {}
      excluye: [0]
    - etiqueta: "Dom f"
      resultado: true
      tramos:
          - { desde: -3, hasta: 5, cerrado: [true, false] }
      excluye: [0, 4]
  descripcion: "Recta numérica con las cuatro condiciones, una por fila; la intersección (abajo) es [−3, 5) sin los puntos 0 y 4: [−3, 0) ∪ (0, 4) ∪ (4, 5)."
---

## Enunciado

Halla el dominio de

$$
f(x) = \frac{\sqrt{x + 3}}{\ln(5 - x)} + e^{1/x}
$$

## Solución

1. **Estrategia**: anotamos la condición que impone cada parte y al final las intersecamos.
2. **Condiciones**:

   | Parte | Condición | Resultado |
   | --- | --- | --- |
   | $\sqrt{x + 3}$ | $x + 3 \ge 0$ | $x \ge -3$ |
   | $\ln(5 - x)$ | $5 - x > 0$ | $x < 5$ |
   | $\ln(5 - x)$ en el denominador | $5 - x \neq 1$ | $x \neq 4$ |
   | $e^{1/x}$ | $x \neq 0$ | $x \neq 0$ |

3. La tercera condición sale de que $\ln u = 0$ solo si $u = 1$.
4. **Intersecamos**: $[-3, 5)$ sin los puntos $0$ y $4$ (ver recta numérica).

**Resultado final:** $\operatorname{Dom} f = [-3, 0) \cup (0, 4) \cup (4, 5)$
