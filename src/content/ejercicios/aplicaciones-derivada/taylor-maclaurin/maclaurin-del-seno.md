---
titulo: "Polinomio de Maclaurin del seno"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "basico"
metodo: "Polinomio de Maclaurin"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-4, 4]
  y: [-2, 2]
  curvas:
    - expr: "sen(x)"
      etiqueta: 'y = \operatorname{sen} x'
    - expr: "x - x^3/6"
      etiqueta: 'P_3'
      estilo: "referencia"
      desde: -3.1
      hasta: 3.1
    - expr: "x - x^3/6 + x^5/120"
      etiqueta: 'P_5'
  descripcion: "El seno y sus polinomios de Maclaurin de grados 3 (punteado) y 5: cerca de x = 0 coinciden, y el de grado 5 sigue al seno en un intervalo más amplio."
---

## Enunciado

Halla el polinomio de Maclaurin de grado $5$ de $f(x) = \operatorname{sen} x$ y úsalo para estimar $\operatorname{sen} 0.5$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $0$**: siguen el ciclo $\operatorname{sen}, \cos, -\operatorname{sen}, -\cos$.

   | $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
   | --- | --- | --- | --- | --- | --- | --- |
   | $f^{(k)}(0)$ | $0$ | $1$ | $0$ | $-1$ | $0$ | $1$ |

   Solo sobreviven las potencias impares.
3. **Polinomio**:

   $$
   P_5(x) = x - \frac{x^3}{6} + \frac{x^5}{120}
   $$

4. **Estimamos**:

   $$
   P_5(0.5) = 0.5 - 0.020833 + 0.000260 = 0.479427
   $$

5. **Comparación**: $\operatorname{sen} 0.5 = 0.479426\ldots$; el error es del orden de una millonésima.

**Resultado final:** $P_5(x) = x - \dfrac{x^3}{6} + \dfrac{x^5}{120}$; $\operatorname{sen} 0.5 \approx 0.479427$.
