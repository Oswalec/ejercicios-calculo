---
titulo: "Derivada enésima de sen² x"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "avanzado"
metodo: "Reducción de potencia antes de derivar"
orden: 8
---

## Enunciado

Halla la derivada de orden $n \ge 1$ de $f(x) = \operatorname{sen}^2 x$.

## Solución

1. **Idea**: derivar $\operatorname{sen}^2 x$ varias veces produce productos cada vez más largos. Conviene linealizar primero con la identidad de reducción de potencia:

   $$
   \operatorname{sen}^2 x = \frac{1 - \cos 2x}{2} = \frac{1}{2} - \frac{1}{2}\cos 2x
   $$

2. **La constante** desaparece desde la primera derivada.
3. **Derivada enésima de $\cos 2x$**, con el patrón del coseno: $\left(\cos 2x\right)^{(n)} = 2^{n}\cos\left(2x + \frac{n\pi}{2}\right)$.
4. **Juntamos**:

   $$
   f^{(n)}(x) = -\frac{1}{2} \cdot 2^{n}\cos\left(2x + \frac{n\pi}{2}\right) = -2^{n - 1}\cos\left(2x + \frac{n\pi}{2}\right)
   $$

5. **Comprobación** con $n = 1$: la fórmula da $-\cos\left(2x + \frac{\pi}{2}\right) = \operatorname{sen} 2x$, y derivando directamente $2\operatorname{sen} x\cos x = \operatorname{sen} 2x$.

**Resultado final:** $f^{(n)}(x) = -2^{n - 1}\cos\left(2x + \dfrac{n\pi}{2}\right)$ para $n \ge 1$.
