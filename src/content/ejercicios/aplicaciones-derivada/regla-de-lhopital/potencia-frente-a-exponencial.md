---
titulo: "Una potencia frente a la exponencial"
tema: "aplicaciones-derivada"
seccion: "regla-de-lhopital"
dificultad: "intermedio"
metodo: "Regla de L'Hôpital repetida en la forma ∞/∞"
orden: 5
---

## Enunciado

Calcula

$$
\lim_{x \to \infty} \frac{x^3}{e^{x}}
$$

## Solución

1. **Forma**: $\frac{\infty}{\infty}$.
2. **Regla de L'Hôpital**: si $\frac{f(x)}{g(x)}$ da una forma $\frac{0}{0}$ o $\frac{\infty}{\infty}$ y existe el límite de $\frac{f'(x)}{g'(x)}$, entonces

   $$
   \lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}
   $$
3. **Aplicaciones sucesivas**: el numerador pierde un grado en cada paso y el denominador sigue siendo $e^{x}$.

   | Paso | Cociente | Forma |
   | --- | --- | --- |
   | $1$ | $\frac{3x^2}{e^{x}}$ | $\frac{\infty}{\infty}$ |
   | $2$ | $\frac{6x}{e^{x}}$ | $\frac{\infty}{\infty}$ |
   | $3$ | $\frac{6}{e^{x}}$ | $\frac{6}{\infty} \to 0$ |

4. **Resultado**: el límite es $0$.
5. **Interpretación**: la exponencial crece más rápido que cualquier potencia; con $x^n$ se aplicaría la regla $n$ veces y se llegaría a $\frac{n!}{e^{x}} \to 0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{x^3}{e^{x}} = 0$
