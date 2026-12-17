---
titulo: "Continuidad uniforme de una función lineal"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "intermedio"
metodo: "Definición de continuidad uniforme"
orden: 1
---

## Enunciado

Demuestra que $f(x) = 3x + 1$ es uniformemente continua en $\mathbb{R}$.

## Solución

1. **Continuidad uniforme**: $f$ es uniformemente continua en $I$ si para todo $\varepsilon > 0$ existe $\delta > 0$, **el mismo para todos los puntos**, tal que

   $$
   x, y \in I, \ |x - y| < \delta \implies |f(x) - f(y)| < \varepsilon
   $$
2. **Calculamos** la diferencia de imágenes:

   $$
   |f(x) - f(y)| = |(3x + 1) - (3y + 1)| = 3|x - y|
   $$

3. **Elegimos $\delta$**: dado $\varepsilon > 0$, tomamos $\delta = \frac{\varepsilon}{3}$, que solo depende de $\varepsilon$, no del punto.
4. **Verificación**: si $|x - y| < \delta$,

   $$
   |f(x) - f(y)| = 3|x - y| < 3 \cdot \frac{\varepsilon}{3} = \varepsilon
   $$

**Resultado final:** Con $\delta = \dfrac{\varepsilon}{3}$, $f$ es uniformemente continua en $\mathbb{R}$.
