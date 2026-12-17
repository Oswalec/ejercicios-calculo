---
titulo: "Integral de una constante y una potencia"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "Reglas de la constante y de la potencia"
orden: 2
---

## Enunciado

Calcula $\displaystyle \int \left(5 - 3x^4\right)dx$.

## Solución

1. Fórmulas: $\int k\,dx = kx + C$ y $\displaystyle \int x^n\,dx = \frac{x^{n+1}}{n + 1} + C$ ($n \neq -1$).
2. Separamos por linealidad:

   $$
   \int \left(5 - 3x^4\right) dx = \int 5\,dx - 3\int x^4\,dx
   $$

3. Integramos cada término:

   $$
   \int 5\,dx = 5x, \qquad 3\int x^4\,dx = 3 \cdot \frac{x^5}{5} = \frac{3}{5}x^5
   $$

4. Restamos y agregamos la constante: $5x - \frac{3}{5}x^5 + C$.
5. Comprobación: $\left(5x - \frac{3}{5}x^5\right)' = 5 - 3x^4$.

**Resultado final:** $\displaystyle \int \left(5 - 3x^4\right)dx = 5x - \frac{3}{5}x^5 + C$
