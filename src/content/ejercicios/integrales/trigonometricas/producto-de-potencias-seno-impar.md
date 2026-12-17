---
titulo: "Producto de potencias con seno impar"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Separar sen x y sustituir u = cos x"
orden: 3
---

## Enunciado

Calcula $\displaystyle \int \operatorname{sen}^3 x\cos^2 x\,dx$.

## Solución

1. Estrategia: la potencia del **seno es impar**. Separamos un $\operatorname{sen} x$ (será el $du$) y pasamos el resto a cosenos con $\operatorname{sen}^2 x = 1 - \cos^2 x$:

   $$
   \operatorname{sen}^3 x\cos^2 x = \left(1 - \cos^2 x\right)\cos^2 x \cdot \operatorname{sen} x
   $$

2. Cambio de variable:

   $$
   u = \cos x \qquad du = -\operatorname{sen} x\,dx \implies \operatorname{sen} x\,dx = -du
   $$

3. Sustituimos y distribuimos:

   $$
   \int \left(1 - u^2\right)u^2\,(-du) = -\int \left(u^2 - u^4\right) du = -\frac{u^3}{3} + \frac{u^5}{5} + C
   $$

4. Regresamos a $x$: $-\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C$.
5. Comprobación: la derivada es $\cos^2 x\operatorname{sen} x - \cos^4 x\operatorname{sen} x = \operatorname{sen} x\cos^2 x\left(1 - \cos^2 x\right) = \operatorname{sen}^3 x\cos^2 x$.

**Resultado final:** $\displaystyle \int \operatorname{sen}^3 x\cos^2 x\,dx = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C$
