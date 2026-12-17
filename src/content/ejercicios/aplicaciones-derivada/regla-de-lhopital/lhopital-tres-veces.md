---
titulo: "L'Hôpital aplicado tres veces"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "intermedio"
metodo: "Regla de L'Hôpital repetida"
orden: 4
---

## Enunciado

Calcula

$$
\lim_{x \to 0} \frac{x - \operatorname{sen} x}{x^3}
$$

## Solución

1. **Forma**: $\frac{0 - 0}{0}$, indeterminado.
2. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
3. **Aplicaciones sucesivas**: tras cada paso se vuelve a sustituir; mientras siga siendo $\frac{0}{0}$, se aplica otra vez.

   | Paso | Cociente | Al sustituir $x = 0$ |
   | --- | --- | --- |
   | $1$ | $\frac{1 - \cos x}{3x^2}$ | $\frac{0}{0}$ |
   | $2$ | $\frac{\operatorname{sen} x}{6x}$ | $\frac{0}{0}$ |
   | $3$ | $\frac{\cos x}{6}$ | $\frac{1}{6}$ |

4. **Resultado**: el último cociente ya no es indeterminado, así que el límite vale $\frac{1}{6}$.
5. **Comprobación numérica**: con $x = 0.1$, $\frac{0.1 - 0.0998334}{0.001} \approx 0.1666$, cerca de $\frac{1}{6} \approx 0.1667$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{x - \operatorname{sen} x}{x^3} = \frac{1}{6}$
