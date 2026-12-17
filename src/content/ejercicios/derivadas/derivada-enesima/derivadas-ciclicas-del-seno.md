---
titulo: "Derivadas cíclicas del seno"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "basico"
metodo: "Periodicidad de las derivadas de sen x"
orden: 3
---

## Enunciado

Halla $f^{(27)}(x)$ si $f(x) = \operatorname{sen} x$.

## Solución

1. **Derivadas sucesivas**:

   | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ |
   | --- | --- | --- | --- | --- | --- |
   | $f^{(n)}(x)$ | $\operatorname{sen} x$ | $\cos x$ | $-\operatorname{sen} x$ | $-\cos x$ | $\operatorname{sen} x$ |

2. **Ciclo de 4**: la cuarta derivada vuelve a ser $\operatorname{sen} x$, así que solo importa el resto de $n$ al dividir entre $4$.
3. **Dividimos**: $27 = 4 \cdot 6 + 3$, con resto $3$.
4. **Leemos en la tabla** la columna $n = 3$: $f^{(27)}(x) = -\cos x$.
5. **Forma compacta**: $f^{(n)}(x) = \operatorname{sen}\left(x + \frac{n\pi}{2}\right)$. Con $n = 27$ da $\operatorname{sen}\left(x + \frac{3\pi}{2} + 12\pi\right) = -\cos x$, el mismo resultado.

**Resultado final:** $f^{(27)}(x) = -\cos x$
