---
titulo: "Diferencia de logaritmos al infinito"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "basico"
metodo: "Propiedades del logaritmo y continuidad"
orden: 10
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \left[\ln(2x + 1) - \ln x\right]
$$

## Solución

1. **Tipo**: cada logaritmo tiende a $\infty$: indeterminación $\infty - \infty$. (Para $x > 0$ ambos están definidos.)
2. **Propiedad** del logaritmo de un cociente, $\ln a - \ln b = \ln\frac{a}{b}$:

   $$
   \ln(2x + 1) - \ln x = \ln\left(\frac{2x + 1}{x}\right) = \ln\left(2 + \frac{1}{x}\right)
   $$

3. **Límite del argumento**: $2 + \frac{1}{x} \to 2$.
4. **Continuidad del logaritmo** en $2$:

   $$
   \lim_{x \to \infty} \ln\left(2 + \frac{1}{x}\right) = \ln 2
   $$

**Resultado final:** $\displaystyle \lim_{x \to \infty} \left[\ln(2x + 1) - \ln x\right] = \ln 2$
