---
titulo: "Un polinomio escrito en potencias de (x − 1)"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "basico"
metodo: "Polinomio de Taylor de un polinomio"
orden: 4
---

## Enunciado

Escribe $p(x) = x^3 - 2x + 1$ en potencias de $(x - 1)$ usando el polinomio de Taylor alrededor de $a = 1$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $a = 1$**:

   | $k$ | $p^{(k)}(x)$ | $p^{(k)}(1)$ | $\frac{p^{(k)}(1)}{k!}$ |
   | --- | --- | --- | --- |
   | $0$ | $x^3 - 2x + 1$ | $0$ | $0$ |
   | $1$ | $3x^2 - 2$ | $1$ | $1$ |
   | $2$ | $6x$ | $6$ | $3$ |
   | $3$ | $6$ | $6$ | $1$ |

3. **Polinomio de Taylor de grado 3**: como $p$ tiene grado $3$, sus derivadas de orden $4$ en adelante son $0$ y el polinomio de Taylor es exactamente $p$:

   $$
   p(x) = (x - 1) + 3(x - 1)^2 + (x - 1)^3
   $$

4. **Comprobación** desarrollando: $(x - 1) + 3(x^2 - 2x + 1) + (x^3 - 3x^2 + 3x - 1) = x^3 - 2x + 1$.

**Resultado final:** $p(x) = (x - 1) + 3(x - 1)^2 + (x - 1)^3$
