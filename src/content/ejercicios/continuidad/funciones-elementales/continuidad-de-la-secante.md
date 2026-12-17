---
titulo: "Continuidad de la secante"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "basico"
metodo: "Continuidad del cociente de funciones continuas"
orden: 5
---

## Enunciado

Determina dónde es continua $f(x) = \sec x$.

## Solución

1. **Escribimos** $\sec x = \frac{1}{\cos x}$. El numerador $1$ y el coseno son continuos en $\mathbb{R}$.
2. **Regla del cociente**: es continua donde el denominador no se anula, $\cos x \neq 0$.
3. **Ceros del coseno**:

   $$
   \cos x = 0 \iff x = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}
   $$

4. **Conclusión**: en esos puntos hay asíntotas verticales; en el resto, $f$ es continua.

**Resultado final:** $\sec x$ es continua en $\left\{x \in \mathbb{R} : x \neq \dfrac{\pi}{2} + k\pi,\ k \in \mathbb{Z}\right\}$.
