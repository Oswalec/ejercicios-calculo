---
titulo: "Producto de senos y cosenos con argumentos distintos"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Fórmula de producto a suma"
orden: 9
---

## Enunciado

Calcula $\displaystyle \int \operatorname{sen}(3x)\cos(2x)\,dx$.

## Solución

1. Estrategia: con argumentos distintos ($3x$ y $2x$) se usa la fórmula de producto a suma:

   $$
   \operatorname{sen} A\cos B = \frac{1}{2}\left[\operatorname{sen}(A + B) + \operatorname{sen}(A - B)\right]
   $$

2. Con $A = 3x$ y $B = 2x$:

   $$
   \operatorname{sen}(3x)\cos(2x) = \frac{1}{2}\left[\operatorname{sen}(5x) + \operatorname{sen} x\right]
   $$

3. Integramos, usando $\int \operatorname{sen}(kx)\,dx = -\frac{\cos(kx)}{k}$:

   $$
   \frac{1}{2}\left[-\frac{\cos(5x)}{5} - \cos x\right] + C = -\frac{\cos(5x)}{10} - \frac{\cos x}{2} + C
   $$

4. Comprobación: $\left(-\frac{\cos(5x)}{10} - \frac{\cos x}{2}\right)' = \frac{\operatorname{sen}(5x)}{2} + \frac{\operatorname{sen} x}{2}$, que es el integrando del paso 2.

**Resultado final:** $\displaystyle \int \operatorname{sen}(3x)\cos(2x)\,dx = -\frac{\cos(5x)}{10} - \frac{\cos x}{2} + C$
