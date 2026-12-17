---
titulo: "Grado necesario para aproximar e con precisión"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "avanzado"
metodo: "Residuo de Lagrange y elección del grado"
orden: 10
---

## Enunciado

¿Qué grado debe tener el polinomio de Maclaurin de $e^{x}$ para aproximar $e$ con un error menor que $0.001$? Calcula la aproximación.

## Solución

1. **Residuo de Lagrange** en $x = 1$:

   $$
   \lvert R_n(1) \rvert = \frac{e^{c}}{(n + 1)!}, \qquad 0 < c < 1
   $$

2. **Acotamos** $e^{c} < e < 3$, así que basta que

   $$
   \frac{3}{(n + 1)!} < 0.001 \iff (n + 1)! > 3000
   $$

3. **Probamos valores**:

   | $n$ | $(n + 1)!$ | Cota $\frac{3}{(n + 1)!}$ | ¿Basta? |
   | --- | --- | --- | --- |
   | $5$ | $720$ | $0.0042$ | No |
   | $6$ | $5040$ | $0.0006$ | Sí |

4. **Aproximación** con $n = 6$:

   $$
   P_6(1) = 1 + 1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{24} + \frac{1}{120} + \frac{1}{720} \approx 2.718056
   $$

5. **Comprobación**: $e = 2.718282\ldots$; el error real es $0.000226 < 0.001$.

**Resultado final:** Basta el grado $6$: $e \approx 2.718056$.
