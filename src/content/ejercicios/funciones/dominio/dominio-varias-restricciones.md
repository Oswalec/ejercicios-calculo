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

1. Raíz cuadrada: $x + 3 \ge 0$, es decir, $x \ge -3$.
2. Logaritmo: su argumento debe ser positivo, $5 - x > 0$, es decir, $x < 5$.
3. Denominador: $\ln(5 - x) \neq 0$. Como $\ln u = 0$ solo si $u = 1$, se exige $5 - x \neq 1$, es decir, $x \neq 4$.
4. Exponencial: $e^{u}$ está definida para todo $u$, pero el exponente $\frac{1}{x}$ exige $x \neq 0$.
5. Intersecamos: $[-3, 5)$ sin los puntos $0$ y $4$.

**Resultado final:** $\operatorname{Dom} f = [-3, 0) \cup (0, 4) \cup (4, 5)$
