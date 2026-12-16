---
titulo: "Dominio con una raíz en el denominador"
tema: "funciones"
seccion: "dominio"
dificultad: "intermedio"
metodo: "Radicando estrictamente positivo"
orden: 5
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-5, 5]
  marcas: [-3, 3]
  filas:
    - etiqueta: "signo de 9 − x²"
      signos:
          - { x: -4, texto: "−" }
          - { x: 0, texto: "+" }
          - { x: 4, texto: "−" }
    - etiqueta: "9 − x² > 0"
      resultado: true
      tramos:
          - { desde: -3, hasta: 3 }
  descripcion: "Recta numérica: 9 − x² es positivo solo entre −3 y 3; como la raíz está en el denominador se excluyen los extremos, y el dominio es (−3, 3)."
---

## Enunciado

Halla el dominio de

$$
f(x) = \frac{x + 2}{\sqrt{9 - x^2}}
$$

## Solución

1. La raíz exige $9 - x^2 \ge 0$, y además, por estar en el denominador, no puede valer $0$. La condición es $9 - x^2 > 0$.
2. Resolvemos: $x^2 < 9$, es decir, $|x| < 3$, o sea $-3 < x < 3$.
3. El numerador no impone restricciones.
4. Los extremos $\pm 3$ se excluyen porque anulan el denominador.

**Resultado final:** $\operatorname{Dom} f = (-3, 3)$
