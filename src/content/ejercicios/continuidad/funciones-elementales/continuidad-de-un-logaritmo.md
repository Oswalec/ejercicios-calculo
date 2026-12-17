---
titulo: "Continuidad de una función logarítmica"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "basico"
metodo: "Continuidad de la composición con el logaritmo"
orden: 4
---

## Enunciado

Determina dónde es continua $f(x) = \ln\left(x^2 - 1\right)$.

## Solución

1. **Piezas**: $\ln u$ es continuo en $(0, \infty)$ y $u = x^2 - 1$ es un polinomio, continuo en $\mathbb{R}$.
2. **Continuidad de la composición**: si $g$ es continua en $a$ y $h$ es continua en $g(a)$, entonces $h \circ g$ es continua en $a$. Entonces $f$ es continua donde el argumento es positivo:

   $$
   x^2 - 1 > 0
   $$

3. **Resolvemos**: $x^2 > 1$, es decir, $x < -1$ o $x > 1$.

   | Intervalo | $x^2 - 1$ |
   | --- | --- |
   | $(-\infty, -1)$ | $+$ |
   | $(-1, 1)$ | $-$ |
   | $(1, \infty)$ | $+$ |

4. Ese conjunto es todo el dominio de $f$: es continua en todo su dominio.

**Resultado final:** $f$ es continua en $(-\infty, -1) \cup (1, \infty)$.
