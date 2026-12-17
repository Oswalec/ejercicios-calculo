---
titulo: "Logaritmos al infinito con propiedades"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "intermedio"
metodo: "Propiedades del logaritmo y continuidad"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left[\ln(x^2 + 1) - 2\ln x\right]
$$

## Solución

1. **Tipo**: ambos términos tienden a $\infty$: indeterminación $\infty - \infty$.
2. **Propiedades del logaritmo**: $2\ln x = \ln\left(x^2\right)$ y $\ln a - \ln b = \ln\frac{a}{b}$:

   $$
   \ln\left(x^2 + 1\right) - \ln\left(x^2\right) = \ln\left(\frac{x^2 + 1}{x^2}\right) = \ln\left(1 + \frac{1}{x^2}\right)
   $$

3. **Límite del argumento**: $1 + \frac{1}{x^2} \to 1$.
4. **Continuidad del logaritmo** en $1$:

   $$
   \lim_{x \to \infty} \ln\left(1 + \frac{1}{x^2}\right) = \ln 1 = 0
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left[\ln(x^2 + 1) - 2\ln x\right] = 0$
