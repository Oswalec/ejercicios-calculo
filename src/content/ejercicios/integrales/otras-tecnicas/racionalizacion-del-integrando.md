---
titulo: "Racionalización del integrando con u = √x"
tema: "integrales"
seccion: "otras-tecnicas"
dificultad: "intermedio"
metodo: "Sustitución que elimina el radical"
orden: 1
---

## Enunciado

Calcula $\displaystyle \int \frac{dx}{1 + \sqrt{x}}$, para $x \ge 0$.

## Solución

1. Idea: la raíz impide usar las fórmulas. La eliminamos llamando $u$ a la raíz, de modo que el integrando se vuelva racional.
2. Cambio de variable ($u \ge 0$):

   $$
   u = \sqrt{x} \qquad x = u^2 \qquad dx = 2u\,du
   $$

3. Sustituimos:

   $$
   \int \frac{dx}{1 + \sqrt{x}} = \int \frac{2u}{1 + u}\,du
   $$

4. La fracción es impropia (mismo grado). Dividimos: $2u = 2(1 + u) - 2$, así que

   $$
   \frac{2u}{1 + u} = 2 - \frac{2}{1 + u}
   $$

5. Integramos (sin valor absoluto, porque $1 + u > 0$):

   $$
   \int \left(2 - \frac{2}{1 + u}\right) du = 2u - 2\ln(1 + u) + C
   $$

6. Regresamos a $x$: $2\sqrt{x} - 2\ln\left(1 + \sqrt{x}\right) + C$.

**Resultado final:** $\displaystyle \int \frac{dx}{1 + \sqrt{x}} = 2\sqrt{x} - 2\ln\left(1 + \sqrt{x}\right) + C$
