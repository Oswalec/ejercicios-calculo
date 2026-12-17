---
titulo: "Polinomio de Maclaurin del coseno"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "basico"
metodo: "Polinomio de Maclaurin"
orden: 3
---

## Enunciado

Halla el polinomio de Maclaurin de grado $4$ de $f(x) = \cos x$ y úsalo para estimar $\cos 0.2$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $0$**:

   | $k$ | $0$ | $1$ | $2$ | $3$ | $4$ |
   | --- | --- | --- | --- | --- | --- |
   | $f^{(k)}(x)$ | $\cos x$ | $-\operatorname{sen} x$ | $-\cos x$ | $\operatorname{sen} x$ | $\cos x$ |
   | $f^{(k)}(0)$ | $1$ | $0$ | $-1$ | $0$ | $1$ |

   Solo sobreviven las potencias pares.
3. **Polinomio**:

   $$
   P_4(x) = 1 - \frac{x^2}{2} + \frac{x^4}{24}
   $$

4. **Estimamos**:

   $$
   P_4(0.2) = 1 - 0.02 + 0.0000667 = 0.9800667
   $$

5. **Comparación**: $\cos 0.2 = 0.9800666\ldots$; coinciden en siete decimales.

**Resultado final:** $P_4(x) = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$; $\cos 0.2 \approx 0.98007$.
