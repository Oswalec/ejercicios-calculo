---
titulo: "Maclaurin de e^(−x²) por sustitución"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "intermedio"
metodo: "Sustitución en un polinomio de Maclaurin conocido"
orden: 8
---

## Enunciado

Halla el polinomio de Maclaurin de grado $6$ de $f(x) = e^{-x^2}$ sin derivar $f$, y úsalo para estimar $e^{-0.25}$.

## Solución

1. **Idea**: derivar $e^{-x^2}$ seis veces es largo. Partimos del polinomio de la exponencial:

   $$
   e^{u} \approx 1 + u + \frac{u^2}{2} + \frac{u^3}{6}
   $$

2. **Sustituimos** $u = -x^2$; cada potencia $u^k$ da $x^{2k}$, así que basta llegar a $u^3$ para tener grado $6$:

   $$
   e^{-x^2} \approx 1 - x^2 + \frac{x^4}{2} - \frac{x^6}{6}
   $$

3. **Estimamos** $e^{-0.25}$ con $x = 0.5$ (porque $x^2 = 0.25$):

   $$
   P_6(0.5) = 1 - 0.25 + 0.03125 - 0.002604 = 0.778646
   $$

4. **Comparación**: $e^{-0.25} = 0.778801\ldots$; el error es de unas $0.00016$.

**Resultado final:** $P_6(x) = 1 - x^2 + \dfrac{x^4}{2} - \dfrac{x^6}{6}$; $e^{-0.25} \approx 0.7786$.
