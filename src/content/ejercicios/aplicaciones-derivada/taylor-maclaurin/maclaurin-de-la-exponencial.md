---
titulo: "Polinomio de Maclaurin de eˣ"
tema: "aplicaciones-derivada"
seccion: "taylor-maclaurin"
dificultad: "basico"
metodo: "Polinomio de Maclaurin"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-2.5, 2.5]
  y: [-0.5, 7.5]
  curvas:
    - expr: "exp(x)"
      etiqueta: 'y = e^{x}'
    - expr: "1 + x + x^2/2"
      etiqueta: 'P_2'
      estilo: "referencia"
    - expr: "1 + x + x^2/2 + x^3/6 + x^4/24"
      etiqueta: 'P_4'
  descripcion: "La exponencial y sus polinomios de Maclaurin de grados 2 (punteado) y 4: cuanto mayor es el grado, más se parece el polinomio a eˣ lejos de x = 0."
---

## Enunciado

Halla el polinomio de Maclaurin de grado $4$ de $f(x) = e^{x}$ y úsalo para estimar $e$.

## Solución

1. **Polinomio de Taylor** de grado $n$ de $f$ alrededor de $a$ (si $a = 0$ se llama de Maclaurin):

   $$
   P_n(x) = \sum_{k = 0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^{k}
   $$
2. **Derivadas en $0$**: todas las derivadas de $e^{x}$ son $e^{x}$, así que $f^{(k)}(0) = 1$ para todo $k$.

   | $k$ | $0$ | $1$ | $2$ | $3$ | $4$ |
   | --- | --- | --- | --- | --- | --- |
   | $\frac{f^{(k)}(0)}{k!}$ | $1$ | $1$ | $\frac{1}{2}$ | $\frac{1}{6}$ | $\frac{1}{24}$ |

3. **Polinomio**:

   $$
   P_4(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24}
   $$

4. **Estimamos** $e = e^{1}$:

   $$
   P_4(1) = 1 + 1 + 0.5 + 0.166667 + 0.041667 = 2.708333
   $$

5. **Comparación**: $e = 2.718282\ldots$, así que el error es de unas $0.01$. Con más términos la aproximación mejora.

**Resultado final:** $P_4(x) = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dfrac{x^4}{24}$; $e \approx 2.7083$.
