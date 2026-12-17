---
titulo: "Cota del error con el residuo de Lagrange"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "avanzado"
metodo: "Residuo de Lagrange"
orden: 9
---

## Enunciado

Aproxima $e^{0.5}$ con el polinomio de Maclaurin de grado $3$ de $e^{x}$ y acota el error con el residuo de Lagrange.

## Solución

1. **Residuo de Lagrange**: el error al usar $P_n$ es

   $$
   R_n(x) = \frac{f^{(n + 1)}(c)}{(n + 1)!}\,x^{n + 1}
   $$

   para algún $c$ entre $0$ y $x$.
2. **Aproximación**: con $P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$,

   $$
   P_3(0.5) = 1 + 0.5 + 0.125 + 0.020833 = 1.645833
   $$

3. **Residuo** con $n = 3$: $f^{(4)}(c) = e^{c}$, con $0 < c < 0.5$.
4. **Acotamos** $e^{c}$: como $e^{c} < e^{0.5} < 2$,

   $$
   \lvert R_3(0.5) \rvert < \frac{2}{24}(0.5)^4 = \frac{2 \cdot 0.0625}{24} \approx 0.0052
   $$

5. **Comprobación**: $e^{0.5} = 1.648721\ldots$, así que el error real es $0.002888$, menor que la cota.

**Resultado final:** $e^{0.5} \approx 1.645833$, con error menor que $0.0052$.
