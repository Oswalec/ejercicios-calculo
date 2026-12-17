---
titulo: "Definición formal de límite en una función cuadrática"
tema: "limites"
seccion: "fundamentos"
dificultad: "avanzado"
metodo: "Definición ε-δ con acotación previa"
orden: 7
---

## Enunciado

Demuestra, usando la definición formal ($\varepsilon$-$\delta$), que:

$$
\lim_{x \to 3} x^2 = 9
$$

## Solución

1. **Lo que hay que demostrar.** Según la definición de límite:

   $$
   \forall\, \varepsilon > 0,\ \exists\, \delta > 0 \ \text{tal que} \ |x^2 - 9| < \varepsilon \ \text{siempre que} \ 0 < |x - 3| < \delta.
   $$

2. **Factorización.** Sea $\varepsilon > 0$. Como $x^2 - 9$ es una diferencia de cuadrados:

   $$
   |x^2 - 9| = |(x + 3)(x - 3)| = |x + 3|\,|x - 3| \tag{1}
   $$

   El factor $|x - 3|$ lo controla $\delta$; el factor $|x + 3|$ solo tiene una cota superior si limitamos los valores de $x$. Restringimos el dominio a $0 < |x - 3| < \eta$ y, por comodidad, tomamos $\eta = 1$.

3. **Acotación previa.** Con $\eta = 1$:

   $$
   \begin{aligned}
   0 < |x - 3| < 1 &\implies -1 < x - 3 < 1 \\
   &\implies 2 < x < 4 \\
   &\implies 5 < x + 3 < 7
   \end{aligned} \tag{2}
   $$

   Así, $|x + 3| < 7$, y multiplicando por $|x - 3| > 0$:

   $$
   |x + 3|\,|x - 3| < 7\,|x - 3| \tag{3}
   $$

4. **Propiedad transitiva.** De $(1)$ y $(3)$ se obtiene:

   $$
   |x^2 - 9| < 7\,|x - 3| \tag{4}
   $$

5. **Elección de $\delta$.** Si en ese dominio tomamos:

   $$
   0 < |x - 3| < \delta \implies 7\,|x - 3| < 7\delta
   $$

   entonces basta elegir

   $$
   \delta = \min\left\{1,\ \frac{\varepsilon}{7}\right\} \tag{5}
   $$

   para obtener $7\,|x - 3| < 7 \cdot \dfrac{\varepsilon}{7} = \varepsilon$. El $1$ dentro del mínimo garantiza que sigue valiendo la acotación $(2)$.

6. **Conclusión.** Por $(4)$, $|x^2 - 9| < 7\,|x - 3| < \varepsilon$. Es decir:

   $$
   |x^2 - 9| < \varepsilon \quad \text{siempre que} \quad 0 < |x - 3| < \delta = \min\left\{1,\ \frac{\varepsilon}{7}\right\}.
   $$

   Hemos demostrado que $\displaystyle \lim_{x \to 3} x^2 = 9$. $\blacksquare$

**Resultado final:** Para cada $\varepsilon > 0$ basta $\delta = \min\left\{1, \dfrac{\varepsilon}{7}\right\}$; por lo tanto $\displaystyle \lim_{x \to 3} x^2 = 9$.
