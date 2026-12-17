---
titulo: "Polinomio de Taylor de √x alrededor de 4"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "intermedio"
metodo: "Polinomio de Taylor alrededor de a ≠ 0"
orden: 6
---

## Enunciado

Halla el polinomio de Taylor de grado $2$ de $f(x) = \sqrt{x}$ alrededor de $a = 4$ y úsalo para estimar $\sqrt{4.2}$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $a = 4$**:

   | $k$ | $f^{(k)}(x)$ | $f^{(k)}(4)$ | $\frac{f^{(k)}(4)}{k!}$ |
   | --- | --- | --- | --- |
   | $0$ | $x^{1/2}$ | $2$ | $2$ |
   | $1$ | $\frac{1}{2}x^{-1/2}$ | $\frac{1}{4}$ | $\frac{1}{4}$ |
   | $2$ | $-\frac{1}{4}x^{-3/2}$ | $-\frac{1}{32}$ | $-\frac{1}{64}$ |

3. **Polinomio**:

   $$
   P_2(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}
   $$

4. **Estimamos** con $x - 4 = 0.2$:

   $$
   P_2(4.2) = 2 + 0.05 - 0.000625 = 2.049375
   $$

5. **Comparación**: $\sqrt{4.2} = 2.049390\ldots$. La linealización (grado $1$) daría $2.05$; el término cuadrático corrige el error de $0.0006$ a $0.000015$.

**Resultado final:** $P_2(x) = 2 + \dfrac{x - 4}{4} - \dfrac{(x - 4)^2}{64}$; $\sqrt{4.2} \approx 2.049375$.
