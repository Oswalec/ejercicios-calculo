---
titulo: "Límite al infinito de un cociente de polinomios"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "basico"
metodo: "División entre la mayor potencia de x"
orden: 1
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{3x^2 - x + 2}{5x^2 + 4}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$.
2. **Método**: se divide numerador y denominador entre la mayor potencia de $x$ del denominador; así, todo término de la forma $\frac{c}{x^n}$ tiende a $0$. Aquí es $x^2$:

   $$
   \frac{3x^2 - x + 2}{5x^2 + 4} = \frac{3 - \frac{1}{x} + \frac{2}{x^2}}{5 + \frac{4}{x^2}}
   $$

3. **Pasamos al límite**: $\frac{1}{x}$, $\frac{2}{x^2}$ y $\frac{4}{x^2}$ tienden a $0$:

   $$
   \frac{3 - 0 + 0}{5 + 0} = \frac{3}{5}
   $$

4. **Regla**: con grados iguales, el límite es el cociente de los coeficientes principales.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{3x^2 - x + 2}{5x^2 + 4} = \frac{3}{5}$
