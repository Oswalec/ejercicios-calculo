---
titulo: "Una forma 1^∞ con logaritmos"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "avanzado"
metodo: "Logaritmo del límite y L'Hôpital"
orden: 8
---

## Enunciado

Calcula

$$
\lim_{x \to 0} (1 + 3x)^{1/x}
$$

## Solución

1. **Forma**: la base tiende a $1$ y el exponente a $\pm\infty$: es $1^{\infty}$.
2. **Tomamos logaritmo**: si $y = (1 + 3x)^{1/x}$, entonces

   $$
   \ln y = \frac{\ln(1 + 3x)}{x} \qquad \left(\frac{0}{0}\right)
   $$

3. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
4. **Límite del logaritmo**:

   $$
   \lim_{x \to 0} \frac{\ln(1 + 3x)}{x} = \lim_{x \to 0} \frac{3/(1 + 3x)}{1} = 3
   $$

5. **Deshacemos el logaritmo**: como $e^{u}$ es continua, $y = e^{\ln y} \to e^{3}$.

**Resultado final:** $\displaystyle \lim_{x \to 0} (1 + 3x)^{1/x} = e^{3}$
