---
titulo: "Una forma 0⁰: x elevado a sen x"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "avanzado"
metodo: "Logaritmo del límite, reescritura como ∞/∞ y L'Hôpital"
orden: 9
---

## Enunciado

Calcula

$$
\lim_{x \to 0^+} x^{\operatorname{sen} x}
$$

## Solución

1. **Forma**: base y exponente tienden a $0$: es $0^{0}$.
2. **Tomamos logaritmo**: si $y = x^{\operatorname{sen} x}$, entonces $\ln y = \operatorname{sen} x\,\ln x$, de la forma $0 \cdot (-\infty)$.
3. **Reescribimos como cociente**:

   $$
   \ln y = \frac{\ln x}{1/\operatorname{sen} x} \qquad \left(\frac{-\infty}{\infty}\right)
   $$

4. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
5. **Derivadas**: $(\ln x)' = \frac{1}{x}$ y $\left(\frac{1}{\operatorname{sen} x}\right)' = -\frac{\cos x}{\operatorname{sen}^2 x}$. El nuevo cociente es

   $$
   \frac{1/x}{-\cos x/\operatorname{sen}^2 x} = -\frac{\operatorname{sen} x}{x} \cdot \frac{\operatorname{sen} x}{\cos x} \xrightarrow[x \to 0^+]{} -1 \cdot 0 = 0
   $$

6. **Deshacemos el logaritmo**: $\ln y \to 0$, así que $y \to e^{0} = 1$.

**Resultado final:** $\displaystyle \lim_{x \to 0^+} x^{\operatorname{sen} x} = 1$
