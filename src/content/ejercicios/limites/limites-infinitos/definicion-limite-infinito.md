---
titulo: "Definición formal de un límite infinito"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "intermedio"
metodo: "Definición M-δ de límite infinito"
orden: 1
---

## Enunciado

Demuestra, usando la definición formal, que:

$$
\lim_{x \to 0} \frac{1}{x^2} = +\infty
$$

## Solución

1. **Definición**: $\lim_{x \to a} f(x) = +\infty$ significa que para todo $M > 0$ existe $\delta > 0$ tal que

   $$
   0 < |x - a| < \delta \implies f(x) > M
   $$

   Es decir, $f$ supera cualquier altura $M$ si $x$ está lo bastante cerca de $a$.
2. **Análisis previo** (buscamos $\delta$): para $x \neq 0$, $x^2 > 0$, así que

   $$
   \frac{1}{x^2} > M \iff x^2 < \frac{1}{M} \iff |x| < \frac{1}{\sqrt{M}}
   $$

3. **Elección**: dado $M > 0$, tomamos $\delta = \frac{1}{\sqrt{M}} > 0$.
4. **Verificación**: si $0 < |x| < \delta$, entonces

   $$
   0 < x^2 < \delta^2 = \frac{1}{M} \implies \frac{1}{x^2} > M
   $$

   (al tomar recíprocos de cantidades positivas se invierte la desigualdad).
5. **Conclusión**: como $M > 0$ fue arbitrario, se cumple la definición. Por ejemplo, para $M = 100$ basta $\delta = 0.1$.

**Resultado final:** Para cada $M > 0$ basta $\delta = \dfrac{1}{\sqrt{M}}$; por lo tanto $\displaystyle \lim_{x \to 0} \frac{1}{x^2} = +\infty$.
