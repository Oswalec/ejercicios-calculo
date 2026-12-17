---
titulo: "L'Hôpital con un cociente de polinomios"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "basico"
metodo: "Regla de L'Hôpital en la forma 0/0"
orden: 1
---

## Enunciado

Calcula

$$
\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4}
$$

## Solución

1. **Sustitución directa**: $\frac{8 - 8}{4 - 4} = \frac{0}{0}$, indeterminado.
2. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
3. **Derivamos numerador y denominador por separado**:

   $$
   \lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4} = \lim_{x \to 2} \frac{3x^2}{2x} = \frac{12}{4} = 3
   $$

4. **Comprobación factorizando**: $\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{x^2 + 2x + 4}{x + 2} \to \frac{12}{4} = 3$.

**Resultado final:** $\displaystyle \lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4} = 3$
