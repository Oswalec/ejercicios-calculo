---
titulo: "Demostración de la unicidad del límite"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "avanzado"
metodo: "Reducción al absurdo con la definición ε-δ"
orden: 5
---

## Enunciado

Demuestra que si $\displaystyle \lim_{x \to a} f(x) = L$ y $\displaystyle \lim_{x \to a} f(x) = M$, entonces $L = M$.

## Solución

1. **Estrategia**: por contradicción. Supongamos $L \neq M$ y elegimos un $\varepsilon$ igual a la mitad de la distancia entre ellos:

   $$
   \varepsilon = \frac{|L - M|}{2} > 0
   $$

2. **Definición de límite, dos veces**:
   - Como $f \to L$, existe $\delta_1 > 0$ con $0 < |x - a| < \delta_1 \implies |f(x) - L| < \varepsilon$.
   - Como $f \to M$, existe $\delta_2 > 0$ con $0 < |x - a| < \delta_2 \implies |f(x) - M| < \varepsilon$.
3. **Tomamos un $x$** que cumpla ambas condiciones: $0 < |x - a| < \min\{\delta_1, \delta_2\}$.
4. **Desigualdad triangular**:

   $$
   |L - M| \le |L - f(x)| + |f(x) - M| < \varepsilon + \varepsilon = |L - M|
   $$

5. **Contradicción**: $|L - M| < |L - M|$ es imposible. Por lo tanto $L = M$. Intuición: $f(x)$ no puede estar a la vez muy cerca de dos números distintos.

**Resultado final:** El límite de una función en un punto, si existe, es único: $L = M$.
