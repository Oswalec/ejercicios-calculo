---
titulo: "Cociente con el numerador de menor grado"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "basico"
metodo: "Comparación de grados y división por la mayor potencia de x"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{2x + 1}{x^2 + 3}
$$

## Solución

1. **Grados**: numerador $1$, denominador $2$.
2. **Método**: se divide numerador y denominador entre la mayor potencia de $x$ del denominador; así, todo término de la forma $\frac{c}{x^n}$ tiende a $0$. Aquí es $x^2$:

   $$
   \frac{2x + 1}{x^2 + 3} = \frac{\frac{2}{x} + \frac{1}{x^2}}{1 + \frac{3}{x^2}}
   $$

3. **Pasamos al límite**:

   $$
   \frac{0 + 0}{1 + 0} = 0
   $$

4. **Regla**: si el grado del numerador es menor, el límite al infinito es $0$ (asíntota horizontal $y = 0$).

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{2x + 1}{x^2 + 3} = 0$
