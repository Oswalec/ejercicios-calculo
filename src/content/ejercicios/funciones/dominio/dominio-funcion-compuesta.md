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

1. **Fórmula** del dominio de una composición: $x$ debe estar en el dominio de $g$, y $g(x)$ en el dominio de $f$:

   $$
   \operatorname{Dom}(f \circ g) = \{x \in \operatorname{Dom} g : g(x) \in \operatorname{Dom} f\}
   $$

2. **Dominios por separado**: $\operatorname{Dom} g = \mathbb{R} \setminus \{2\}$ y $\operatorname{Dom} f = [0, \infty)$.
3. **Condición** $g(x) \in \operatorname{Dom} f$:

   $$
   \frac{1}{x - 2} \ge 0
   $$

   El numerador es $1 > 0$, así que la fracción nunca vale $0$ y es positiva solo cuando $x - 2 > 0$, es decir, $x > 2$.
4. **Intersecamos** con $\operatorname{Dom} g$: la condición $x \neq 2$ ya está incluida.
5. La fórmula de la composición es

   $$
   (f \circ g)(x) = \sqrt{\frac{1}{x - 2}} = \frac{1}{\sqrt{x - 2}}
   $$

**Resultado final:** $\operatorname{Dom}(f \circ g) = (2, \infty)$, y $(f \circ g)(x) = \dfrac{1}{\sqrt{x - 2}}$
