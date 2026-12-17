---
titulo: "Derivada de orden 10 de cos 2x en cero"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "intermedio"
metodo: "Ciclo de derivadas con regla de la cadena"
orden: 4
---

## Enunciado

Sea $f(x) = \cos(2x)$. Halla una fórmula para $f^{(n)}(x)$ y calcula $f^{(10)}(0)$.

## Solución

1. **Cada derivada** multiplica por $2$ (regla de la cadena) y avanza un paso en el ciclo del coseno:

   | $n$ | $1$ | $2$ | $3$ | $4$ |
   | --- | --- | --- | --- | --- |
   | $f^{(n)}(x)$ | $-2\operatorname{sen} 2x$ | $-4\cos 2x$ | $8\operatorname{sen} 2x$ | $16\cos 2x$ |

2. **Forma compacta**: como $\left(\cos u\right)' = \cos\left(u + \frac{\pi}{2}\right)$,

   $$
   f^{(n)}(x) = 2^{n}\cos\left(2x + \frac{n\pi}{2}\right)
   $$

3. **Evaluamos en $n = 10$, $x = 0$**:

   $$
   f^{(10)}(0) = 2^{10}\cos(5\pi) = 1024 \cdot (-1) = -1024
   $$

4. **Comprobación con el ciclo**: $10 = 4 \cdot 2 + 2$, resto $2$, así que $f^{(10)}(x) = -2^{10}\cos 2x$, que en $0$ vale $-1024$.

**Resultado final:** $f^{(n)}(x) = 2^{n}\cos\left(2x + \dfrac{n\pi}{2}\right)$; $f^{(10)}(0) = -1024$.
