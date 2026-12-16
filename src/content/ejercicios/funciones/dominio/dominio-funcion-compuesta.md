---
titulo: "Dominio de una función compuesta"
tema: "funciones"
seccion: "dominio"
dificultad: "intermedio"
metodo: "Condición x ∈ Dom g y g(x) ∈ Dom f"
orden: 7
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-1, 6]
  marcas: [2]
  filas:
    - etiqueta: "Dom g:  x ≠ 2"
      tramos:
          - {}
      excluye: [2]
    - etiqueta: "g(x) ≥ 0  ⇒  x > 2"
      tramos:
          - { desde: 2 }
    - etiqueta: "Dom (f ∘ g) = (2, ∞)"
      resultado: true
      tramos:
          - { desde: 2 }
  descripcion: "Recta numérica: el dominio de g excluye x = 2 y la condición g(x) ≥ 0 exige x > 2; la intersección es (2, ∞), con 2 excluido (hueco)."
---

## Enunciado

Sean $f(x) = \sqrt{x}$ y $g(x) = \dfrac{1}{x - 2}$. Halla el dominio de $f \circ g$.

## Solución

1. $\operatorname{Dom}(f \circ g) = \{x \in \operatorname{Dom} g : g(x) \in \operatorname{Dom} f\}$.
2. $\operatorname{Dom} g = \mathbb{R} \setminus \{2\}$ y $\operatorname{Dom} f = [0, \infty)$.
3. Necesitamos $g(x) \ge 0$: $\frac{1}{x - 2} \ge 0$. Una fracción con numerador $1 > 0$ es positiva cuando el denominador es positivo, y nunca vale $0$. Entonces $x - 2 > 0$, es decir, $x > 2$.
4. Además $x \neq 2$, que ya está incluido.

**Resultado final:** $\operatorname{Dom}(f \circ g) = (2, \infty)$, y $(f \circ g)(x) = \dfrac{1}{\sqrt{x - 2}}$
