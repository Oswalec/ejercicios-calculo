---
titulo: "Polinomio de Maclaurin de ln(1 + x)"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "intermedio"
metodo: "Polinomio de Maclaurin"
orden: 5
---

## Enunciado

Halla el polinomio de Maclaurin de grado $4$ de $f(x) = \ln(1 + x)$ y úsalo para estimar $\ln 1.1$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $0$**:

   | $k$ | $f^{(k)}(x)$ | $f^{(k)}(0)$ | $\frac{f^{(k)}(0)}{k!}$ |
   | --- | --- | --- | --- |
   | $0$ | $\ln(1 + x)$ | $0$ | $0$ |
   | $1$ | $(1 + x)^{-1}$ | $1$ | $1$ |
   | $2$ | $-(1 + x)^{-2}$ | $-1$ | $-\frac{1}{2}$ |
   | $3$ | $2(1 + x)^{-3}$ | $2$ | $\frac{1}{3}$ |
   | $4$ | $-6(1 + x)^{-4}$ | $-6$ | $-\frac{1}{4}$ |

3. **Polinomio**:

   $$
   P_4(x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4}
   $$

4. **Estimamos** con $x = 0.1$:

   $$
   P_4(0.1) = 0.1 - 0.005 + 0.000333 - 0.000025 = 0.095308
   $$

5. **Comparación**: $\ln 1.1 = 0.095310\ldots$; el error es de unas dos millonésimas.

**Resultado final:** $P_4(x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dfrac{x^4}{4}$; $\ln 1.1 \approx 0.095308$.
