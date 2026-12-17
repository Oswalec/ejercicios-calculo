---
titulo: "Funciones pares, impares o ninguna de las dos"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "basico"
metodo: "Comparación de f(−x) con f(x) y −f(x)"
orden: 3
---

## Enunciado

Clasifica como par, impar o ninguna:

$$
f(x) = x^3 - x, \qquad g(x) = x^4 + \cos x, \qquad h(x) = x^2 + x
$$

## Solución

1. **Criterio**: con dominio simétrico (aquí los tres son $\mathbb{R}$), $f$ es par si $f(-x) = f(x)$ e impar si $f(-x) = -f(x)$.
2. **$f(x) = x^3 - x$**:

   $$
   f(-x) = (-x)^3 - (-x) = -x^3 + x = -\left(x^3 - x\right) = -f(x)
   $$

   Es **impar**.
3. **$g(x) = x^4 + \cos x$**, usando que el coseno es par:

   $$
   g(-x) = (-x)^4 + \cos(-x) = x^4 + \cos x = g(x)
   $$

   Es **par**.
4. **$h(x) = x^2 + x$**: $h(-x) = x^2 - x$. Un contraejemplo basta para descartar ambas:

   | | $h(-1)$ | $h(1)$ | $-h(1)$ |
   | --- | --- | --- | --- |
   | Valor | $0$ | $2$ | $-2$ |

   $h(-1)$ no es igual a $h(1)$ ni a $-h(1)$: **ni par ni impar**.

**Resultado final:** $f$ es impar, $g$ es par y $h$ no es par ni impar.
