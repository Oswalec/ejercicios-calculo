---
titulo: "Logaritmo frente a raíz cuadrada"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "basico"
metodo: "Regla de L'Hôpital en la forma ∞/∞"
orden: 3
---

## Enunciado

Calcula

$$
\lim_{x \to \infty} \frac{\ln x}{\sqrt{x}}
$$

## Solución

1. **Forma**: numerador y denominador tienden a $\infty$, así que es $\frac{\infty}{\infty}$.
2. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
3. **Derivadas**: $(\ln x)' = \frac{1}{x}$ y $\left(\sqrt{x}\right)' = \frac{1}{2\sqrt{x}}$.
4. **Simplificamos** el nuevo cociente:

   $$
   \frac{1/x}{1/\left(2\sqrt{x}\right)} = \frac{2\sqrt{x}}{x} = \frac{2}{\sqrt{x}} \xrightarrow[x \to \infty]{} 0
   $$

5. **Interpretación**: el logaritmo crece más despacio que cualquier potencia positiva de $x$, incluso que $\sqrt{x}$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{\ln x}{\sqrt{x}} = 0$
