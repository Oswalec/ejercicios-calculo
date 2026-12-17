---
titulo: "x² es uniformemente continua en un intervalo acotado"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "intermedio"
metodo: "Definición de continuidad uniforme con acotación"
orden: 2
---

## Enunciado

Demuestra que $f(x) = x^2$ es uniformemente continua en $[0, 2]$.

## Solución

1. **Continuidad uniforme**: $f$ es uniformemente continua en $I$ si para todo $\varepsilon > 0$ existe $\delta > 0$, **el mismo para todos los puntos**, tal que

   $$
   x, y \in I, \ |x - y| < \delta \implies |f(x) - f(y)| < \varepsilon
   $$
2. **Factorizamos** la diferencia de cuadrados:

   $$
   |f(x) - f(y)| = \left|x^2 - y^2\right| = |x + y|\,|x - y|
   $$

3. **Acotamos** el factor que depende del punto: en $[0, 2]$, $|x + y| = x + y \le 4$, así que

   $$
   |f(x) - f(y)| \le 4|x - y|
   $$

4. **Elegimos $\delta$**: $\delta = \frac{\varepsilon}{4}$, independiente de $x$ e $y$.
5. **Verificación**: si $|x - y| < \delta$, entonces $|f(x) - f(y)| \le 4|x - y| < \varepsilon$. La clave fue que el intervalo es acotado.

**Resultado final:** Con $\delta = \dfrac{\varepsilon}{4}$, $f(x) = x^2$ es uniformemente continua en $[0, 2]$.
