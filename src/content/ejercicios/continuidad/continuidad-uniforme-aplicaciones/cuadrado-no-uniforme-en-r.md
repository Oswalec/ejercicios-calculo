---
titulo: "x² no es uniformemente continua en ℝ"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "avanzado"
metodo: "Negación de la definición con sucesiones"
orden: 3
---

## Enunciado

Demuestra que $f(x) = x^2$ no es uniformemente continua en $\mathbb{R}$.

## Solución

1. **Negación** de la definición: existe $\varepsilon > 0$ tal que, para **todo** $\delta > 0$, hay puntos $x, y$ con $|x - y| < \delta$ pero $|f(x) - f(y)| \ge \varepsilon$.
2. **Pares de puntos cada vez más cercanos**: $x_n = n + \frac{1}{n}$ e $y_n = n$, con

   $$
   |x_n - y_n| = \frac{1}{n} \to 0
   $$

3. **Sus imágenes no se acercan**:

   $$
   |f(x_n) - f(y_n)| = \left(n + \frac{1}{n}\right)^2 - n^2 = 2 + \frac{1}{n^2} \ge 2
   $$

4. **Conclusión** con $\varepsilon = 2$: dado cualquier $\delta > 0$, elegimos $n$ con $\frac{1}{n} < \delta$ y ese par viola la condición. No hay un $\delta$ común en todo $\mathbb{R}$, porque la parábola se vuelve cada vez más empinada.

**Resultado final:** $f(x) = x^2$ es continua en $\mathbb{R}$, pero no uniformemente continua.
