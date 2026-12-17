---
titulo: "Composición de funciones racionales"
tema: "funciones"
seccion: "composicion"
dificultad: "intermedio"
metodo: "Composición y dominio de la compuesta"
orden: 3
---

## Enunciado

Sean $f(x) = \dfrac{1}{x}$ y $g(x) = \dfrac{1}{x - 2}$. Halla $(f \circ g)(x)$ y su dominio.

## Solución

1. **Fórmula** del dominio de una composición:

   $$
   \operatorname{Dom}(f \circ g) = \{x \in \operatorname{Dom} g : g(x) \in \operatorname{Dom} f\}
   $$

2. **Condiciones**:
   - $x \in \operatorname{Dom} g$: $x \neq 2$.
   - $g(x) \in \operatorname{Dom} f$: $g(x) \neq 0$. Como $\frac{1}{x - 2}$ tiene numerador $1$, nunca vale $0$: no quita puntos.
3. **Componemos**:

   $$
   (f \circ g)(x) = f\left(\frac{1}{x - 2}\right) = \frac{1}{\frac{1}{x - 2}} = x - 2
   $$

4. **El dominio sigue excluyendo** $x = 2$, donde $g$ no existe, aunque la expresión final $x - 2$ sí esté definida allí.

**Resultado final:** $(f \circ g)(x) = x - 2$, con dominio $\mathbb{R} \setminus \{2\}$.
