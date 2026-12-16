---
titulo: "Dominio de una raíz cuadrada de una expresión lineal"
tema: "funciones"
seccion: "dominio"
dificultad: "basico"
metodo: "Radicando no negativo en raíces de índice par"
orden: 2
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-2, 6]
  marcas: [3]
  filas:
    - etiqueta: "6 − 2x ≥ 0  ⇒  x ≤ 3"
      resultado: true
      tramos:
          - { hasta: 3, cerrado: [false, true] }
  descripcion: "Recta numérica: el dominio es la semirrecta (−∞, 3], con el 3 incluido (punto lleno)."
---

## Enunciado

Halla el dominio de

$$
f(x) = \sqrt{6 - 2x}
$$

## Solución

1. Una raíz de índice par solo está definida en los reales si su radicando es mayor o igual que cero.
2. Planteamos $6 - 2x \ge 0$, es decir, $-2x \ge -6$.
3. Al dividir entre $-2$ (negativo) se invierte el sentido de la desigualdad: $x \le 3$.

**Resultado final:** $\operatorname{Dom} f = (-\infty, 3]$
