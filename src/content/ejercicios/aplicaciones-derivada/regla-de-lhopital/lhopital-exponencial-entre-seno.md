---
titulo: "L'Hôpital con exponencial y seno"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "basico"
metodo: "Regla de L'Hôpital en la forma 0/0"
orden: 2
---

## Enunciado

Calcula

$$
\lim_{x \to 0} \frac{e^{2x} - 1}{\operatorname{sen} x}
$$

## Solución

1. **Sustitución directa**: $\frac{1 - 1}{0} = \frac{0}{0}$, indeterminado.
2. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
3. **Derivadas**: $\left(e^{2x} - 1\right)' = 2e^{2x}$ y $\left(\operatorname{sen} x\right)' = \cos x$.
4. **Evaluamos**:

   $$
   \lim_{x \to 0} \frac{2e^{2x}}{\cos x} = \frac{2 \cdot 1}{1} = 2
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{e^{2x} - 1}{\operatorname{sen} x} = 2$
