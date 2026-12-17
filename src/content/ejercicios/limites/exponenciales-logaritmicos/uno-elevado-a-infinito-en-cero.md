---
titulo: "Indeterminación 1^∞ cuando x tiende a cero"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "intermedio"
metodo: "Límite fundamental (1 + u)^(1/u) = e"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} (1 + 2x)^{1/x}
$$

## Solución

1. **Tipo**: la base tiende a $1$ y el exponente $\frac{1}{x}$ no está acotado: $1^{\infty}$.
2. **Límite notable**:

   $$
   \lim_{u \to 0} (1 + u)^{1/u} = e
   $$

   El exponente debe ser el **recíproco** de lo que se suma a $1$.
3. **Ajustamos**: lo que se suma es $2x$, así que escribimos $\frac{1}{x} = \frac{1}{2x} \cdot 2$:

   $$
   (1 + 2x)^{1/x} = \left[(1 + 2x)^{1/(2x)}\right]^{2}
   $$

4. **Aplicamos** con $u = 2x \to 0$: el corchete tiende a $e$, y por continuidad de $t \mapsto t^2$ el límite es $e^{2}$.

**Resultado final:** $\displaystyle \lim_{x \to 0} (1 + 2x)^{1/x} = e^{2}$
