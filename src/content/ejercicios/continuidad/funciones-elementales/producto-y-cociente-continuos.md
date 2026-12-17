---
titulo: "Continuidad de productos y cocientes de funciones elementales"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "intermedio"
metodo: "Propiedades de continuidad del producto y el cociente"
orden: 8
---

## Enunciado

Determina dónde es continua

$$
f(x) = \frac{x^2 e^{x}}{\cos x}
$$

## Solución

1. **Numerador**: $x^2$ y $e^{x}$ son continuas en $\mathbb{R}$, así que su producto $x^2e^{x}$ también lo es.
2. **Denominador**: $\cos x$ es continua en $\mathbb{R}$. El cociente es continuo donde el denominador no se anula.
3. **Ceros del coseno**:

   $$
   \cos x = 0 \iff x = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}
   $$

4. **Conclusión**: $f$ es continua en todo $\mathbb{R}$ salvo en esos puntos.

**Resultado final:** $f$ es continua en $\left\{x : x \neq \dfrac{\pi}{2} + k\pi,\ k \in \mathbb{Z}\right\}$.
