---
titulo: "Crecimiento de un polinomio frente a la exponencial"
tema: "limites"
seccion: "infinito-entre-infinito"
dificultad: "avanzado"
metodo: "Acotación de la exponencial y teorema del encaje"
orden: 9
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{x^3}{e^{x}}
$$

## Solución

1. **Tipo**: numerador y denominador tienden a $\infty$: indeterminación $\frac{\infty}{\infty}$. Vamos a ver que la exponencial crece más rápido que cualquier polinomio.
2. **Desigualdad auxiliar**: para $x > 0$ y todo entero $n \ge 0$,

   $$
   e^{x} > 1 + x + \frac{x^2}{2!} + \cdots + \frac{x^n}{n!}
   $$

   Por inducción: con $g_n(x) = e^{x} - \left(1 + x + \cdots + \frac{x^n}{n!}\right)$, se tiene $g_n(0) = 0$ y $g_n'(x) = g_{n-1}(x) > 0$, partiendo de $g_0(x) = e^{x} - 1 > 0$.
3. **Con $n = 4$** basta quedarse con el último término: $e^{x} > \frac{x^4}{24}$.
4. **Acotamos** (usamos una potencia **mayor** que la del numerador):

   $$
   0 < \frac{x^3}{e^{x}} < \frac{x^3}{x^4/24} = \frac{24}{x} \xrightarrow[x \to \infty]{} 0
   $$

5. **Teorema del encaje**: $\frac{x^3}{e^{x}} \to 0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{x^3}{e^{x}} = 0$
