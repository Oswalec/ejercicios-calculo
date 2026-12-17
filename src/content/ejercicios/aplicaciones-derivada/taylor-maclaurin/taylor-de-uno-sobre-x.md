---
titulo: "Polinomio de Taylor de 1/x alrededor de 2"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "intermedio"
metodo: "Polinomio de Taylor alrededor de a ≠ 0"
orden: 7
---

## Enunciado

Halla el polinomio de Taylor de grado $3$ de $f(x) = \dfrac{1}{x}$ alrededor de $a = 2$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $a = 2$**:

   | $k$ | $f^{(k)}(x)$ | $f^{(k)}(2)$ | $\frac{f^{(k)}(2)}{k!}$ |
   | --- | --- | --- | --- |
   | $0$ | $x^{-1}$ | $\frac{1}{2}$ | $\frac{1}{2}$ |
   | $1$ | $-x^{-2}$ | $-\frac{1}{4}$ | $-\frac{1}{4}$ |
   | $2$ | $2x^{-3}$ | $\frac{1}{4}$ | $\frac{1}{8}$ |
   | $3$ | $-6x^{-4}$ | $-\frac{3}{8}$ | $-\frac{1}{16}$ |

3. **Polinomio**:

   $$
   P_3(x) = \frac{1}{2} - \frac{x - 2}{4} + \frac{(x - 2)^2}{8} - \frac{(x - 2)^3}{16}
   $$

4. **Patrón**: el coeficiente $k$ es $\frac{(-1)^{k}}{2^{k + 1}}$.
5. **Comprobación** en $x = 2.1$: $P_3(2.1) = 0.5 - 0.025 + 0.00125 - 0.0000625 = 0.4761875$, y $\frac{1}{2.1} = 0.4761905$.

**Resultado final:** $P_3(x) = \dfrac{1}{2} - \dfrac{x - 2}{4} + \dfrac{(x - 2)^2}{8} - \dfrac{(x - 2)^3}{16}$
