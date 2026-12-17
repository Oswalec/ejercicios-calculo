---
titulo: "Integral de cos³ x: potencia impar"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Separar un factor y usar la identidad pitagórica"
orden: 2
---

## Enunciado

Calcula $\displaystyle \int \cos^3 x\,dx$.

## Solución

1. Estrategia: con potencia **impar** se separa un factor $\cos x$, que será el $du$, y el resto se pasa a senos con la identidad pitagórica:

   $$
   \cos^3 x = \cos^2 x \cdot \cos x = \left(1 - \operatorname{sen}^2 x\right)\cos x
   $$

2. Cambio de variable:

   $$
   u = \operatorname{sen} x \qquad du = \cos x\,dx
   $$

3. Sustituimos e integramos:

   $$
   \int \left(1 - \operatorname{sen}^2 x\right)\cos x\,dx = \int \left(1 - u^2\right) du = u - \frac{u^3}{3} + C
   $$

4. Regresamos a $x$: $\operatorname{sen} x - \frac{\operatorname{sen}^3 x}{3} + C$.
5. Comprobación: $\left(\operatorname{sen} x - \frac{\operatorname{sen}^3 x}{3}\right)' = \cos x - \operatorname{sen}^2 x\cos x = \cos x\left(1 - \operatorname{sen}^2 x\right) = \cos^3 x$.

**Resultado final:** $\displaystyle \int \cos^3 x\,dx = \operatorname{sen} x - \frac{\operatorname{sen}^3 x}{3} + C$
