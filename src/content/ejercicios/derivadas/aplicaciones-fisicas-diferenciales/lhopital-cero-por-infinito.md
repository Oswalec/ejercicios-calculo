---
titulo: "Regla de L'Hôpital en la forma 0·∞"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Transformación a ∞/∞ y regla de L'Hôpital"
orden: 10
---

## Enunciado

Calcula

$$
\lim_{x \to 0^+} x\ln x
$$

## Solución

1. **Forma**: cuando $x \to 0^+$, $x \to 0$ y $\ln x \to -\infty$. Es $0 \cdot \infty$, y L'Hôpital no se aplica directamente a productos.
2. **Reescribimos como cociente**, pasando $x$ al denominador como $\frac{1}{1/x}$:

   $$
   x\ln x = \frac{\ln x}{1/x}
   $$

   que es de la forma $\frac{-\infty}{\infty}$.
3. **Aplicamos L'Hôpital**, con $(\ln x)' = \frac{1}{x}$ y $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$:

   $$
   \lim_{x \to 0^+} \frac{1/x}{-1/x^2} = \lim_{x \to 0^+} \left(\frac{1}{x} \cdot \frac{x^2}{-1}\right) = \lim_{x \to 0^+} (-x) = 0
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0^+} x\ln x = 0$
