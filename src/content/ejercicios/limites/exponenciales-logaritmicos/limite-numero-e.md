---
titulo: "Límite que define una potencia del número e"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "avanzado"
metodo: "Cambio de variable y límite fundamental de e"
orden: 1
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left(1 + \frac{3}{x}\right)^{x}
$$

## Solución

1. **Tipo**: la base tiende a $1$ y el exponente a $\infty$: indeterminación $1^{\infty}$.
2. **Límite notable** del número $e$:

   $$
   \lim_{u \to \infty} \left(1 + \frac{1}{u}\right)^{u} = e
   $$

3. **Cambio de variable** para que aparezca $\frac{1}{u}$: $\frac{3}{x} = \frac{1}{u}$, es decir, $x = 3u$. Cuando $x \to \infty$, $u \to \infty$.
4. **Reescribimos**:

   $$
   \left(1 + \frac{3}{x}\right)^{x} = \left(1 + \frac{1}{u}\right)^{3u} = \left[\left(1 + \frac{1}{u}\right)^{u}\right]^{3}
   $$

5. **Pasamos al límite** (la función $t \mapsto t^3$ es continua): $e^{3}$. Regla: $\left(1 + \frac{k}{x}\right)^{x} \to e^{k}$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left(1 + \frac{3}{x}\right)^{x} = e^{3}$
