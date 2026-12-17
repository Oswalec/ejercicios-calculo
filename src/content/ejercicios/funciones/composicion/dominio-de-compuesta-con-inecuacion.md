---
titulo: "Dominio de una compuesta que exige una inecuación racional"
tema: "funciones"
seccion: "composicion"
dificultad: "avanzado"
metodo: "Condición g(x) ∈ Dom f e inecuación racional"
orden: 7
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [1, 6]
  marcas: [3, 4]
  filas:
    - etiqueta: "Dom g:  x ≠ 3"
      tramos:
          - {}
      excluye: [3]
    - etiqueta: "signo de (4 − x)/(x − 3)"
      signos:
          - { x: 2, texto: "−" }
          - { x: 3.5, texto: "+" }
          - { x: 5, texto: "−" }
    - etiqueta: "Dom (f ∘ g) = (3, 4]"
      resultado: true
      tramos:
          - { desde: 3, hasta: 4, cerrado: [false, true] }
  descripcion: "Recta numérica: el cociente (4 − x)/(x − 3) es positivo solo entre 3 y 4; el 4 se incluye (cociente 0) y el 3 se excluye (anula el denominador)."
---

## Enunciado

Sean $f(x) = \sqrt{x - 1}$ y $g(x) = \dfrac{1}{x - 3}$. Halla el dominio de $f \circ g$.

## Solución

1. **Componemos**:

   $$
   (f \circ g)(x) = \sqrt{\frac{1}{x - 3} - 1}
   $$

   Condiciones: $x \neq 3$ (dominio de $g$) y radicando $\ge 0$ (dominio de $f$).
2. **Un solo denominador**:

   $$
   \frac{1}{x - 3} - 1 = \frac{1 - (x - 3)}{x - 3} = \frac{4 - x}{x - 3} \ge 0
   $$

3. **Puntos críticos**: $x = 4$ (anula el numerador, se incluye) y $x = 3$ (anula el denominador, se excluye).
4. **Tabla de signos**:

   | Intervalo | $4 - x$ | $x - 3$ | Cociente |
   | --- | --- | --- | --- |
   | $(-\infty, 3)$ | $+$ | $-$ | $-$ |
   | $(3, 4)$ | $+$ | $+$ | $+$ |
   | $(4, \infty)$ | $-$ | $+$ | $-$ |

5. **Solución**: $3 < x \le 4$. No se puede multiplicar directamente por $x - 3$, porque su signo cambia.

**Resultado final:** $\operatorname{Dom}(f \circ g) = (3, 4]$
