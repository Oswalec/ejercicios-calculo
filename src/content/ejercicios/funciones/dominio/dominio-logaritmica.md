---
titulo: "Dominio de una función logarítmica"
tema: "funciones"
seccion: "dominio"
dificultad: "intermedio"
metodo: "Argumento del logaritmo estrictamente positivo"
orden: 6
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-3, 7]
  marcas: [0, 4]
  filas:
    - etiqueta: "signo de x(x − 4)"
      signos:
          - { x: -1.5, texto: "+" }
          - { x: 2, texto: "−" }
          - { x: 5.5, texto: "+" }
    - etiqueta: "x(x − 4) > 0"
      resultado: true
      tramos:
          - { hasta: 0 }
          - { desde: 4 }
  descripcion: "Recta numérica: el producto x(x − 4) es positivo a la izquierda de 0 y a la derecha de 4, y negativo entre ellos; como debe ser estrictamente positivo, el dominio es (−∞, 0) ∪ (4, ∞), sin los extremos."
---

## Enunciado

Halla el dominio de

$$
f(x) = \ln\left(x^2 - 4x\right)
$$

## Solución

1. **Restricción**: el logaritmo solo está definido para argumentos estrictamente positivos:

   $$
   x^2 - 4x > 0
   $$

2. **Factorizamos**: $x(x - 4) > 0$. Los puntos críticos son $x = 0$ y $x = 4$.
3. **Tabla de signos**:

   | Intervalo | $x$ | $x - 4$ | Producto |
   | --- | --- | --- | --- |
   | $(-\infty, 0)$ | $-$ | $-$ | $+$ |
   | $(0, 4)$ | $+$ | $-$ | $-$ |
   | $(4, \infty)$ | $+$ | $+$ | $+$ |

4. Tomamos los intervalos positivos y **excluimos** los puntos críticos, porque $\ln 0$ no está definido.

**Resultado final:** $\operatorname{Dom} f = (-\infty, 0) \cup (4, \infty)$
