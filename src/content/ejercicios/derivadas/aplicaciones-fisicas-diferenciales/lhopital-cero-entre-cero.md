---
titulo: "Regla de L'Hôpital aplicada dos veces"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Regla de L'Hôpital"
orden: 8
---

## Enunciado

Calcula

$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
$$

## Solución

1. Regla de L'Hôpital: si el límite es de la forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$, $f$ y $g$ son derivables cerca de $a$, $g'(x) \neq 0$ cerca de $a$ y existe el límite de $\frac{f'}{g'}$, entonces

   $$
   \lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}
   $$

2. **Forma**: en $x = 0$, el numerador vale $1 - 1 - 0 = 0$ y el denominador $0$. Es $\frac{0}{0}$.
3. **Primera aplicación**:

   $$
   \lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2} = \lim_{x \to 0} \frac{e^{x} - 1}{2x}
   $$

4. Sigue siendo $\frac{0}{0}$. **Segunda aplicación**:

   $$
   \lim_{x \to 0} \frac{e^{x} - 1}{2x} = \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2}
   $$

5. Como el último límite existe, también existen los anteriores y valen $\frac{1}{2}$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2} = \frac{1}{2}$
