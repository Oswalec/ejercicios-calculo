---
titulo: "Derivada enésima de e^(3x)"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "basico"
metodo: "Regla de la cadena repetida y patrón"
orden: 2
---

## Enunciado

Halla la derivada de orden $n$ de $f(x) = e^{3x}$ y calcula $f^{(5)}(0)$.

## Solución

1. **Regla de la cadena**: $\left(e^{3x}\right)' = 3e^{3x}$. Cada derivada multiplica por $3$.
2. **Primeras derivadas**:

   | $n$ | $1$ | $2$ | $3$ |
   | --- | --- | --- | --- |
   | $f^{(n)}(x)$ | $3e^{3x}$ | $9e^{3x}$ | $27e^{3x}$ |

3. **Patrón**:

   $$
   f^{(n)}(x) = 3^{n}e^{3x}
   $$

   Se confirma por inducción: si $f^{(n)}(x) = 3^n e^{3x}$, derivando queda $3^n \cdot 3e^{3x} = 3^{n + 1}e^{3x}$.
4. **Evaluamos**: $f^{(5)}(0) = 3^5 e^{0} = 243$.

**Resultado final:** $f^{(n)}(x) = 3^{n}e^{3x}$; $f^{(5)}(0) = 243$.
