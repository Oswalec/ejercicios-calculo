---
titulo: "El producto de dos funciones impares es par"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "intermedio"
metodo: "Demostración con la definición de paridad"
orden: 4
---

## Enunciado

Demuestra que si $f$ y $g$ son impares con el mismo dominio simétrico, entonces $p(x) = f(x)\,g(x)$ es par. Verifica con $f(x) = x$ y $g(x) = \operatorname{sen} x$.

## Solución

1. **Hipótesis**: para todo $x$ del dominio,

   $$
   f(-x) = -f(x), \qquad g(-x) = -g(x)
   $$

2. **Evaluamos $p$ en $-x$** y usamos las hipótesis:

   $$
   p(-x) = f(-x)\,g(-x) = \left(-f(x)\right)\left(-g(x)\right) = f(x)\,g(x) = p(x)
   $$

3. **Conclusión**: $p(-x) = p(x)$, así que $p$ es par. Los dos signos menos se cancelan, como en $(-1)(-1) = 1$.
4. **Verificación** con $f(x) = x$ y $g(x) = \operatorname{sen} x$ (ambas impares):

   $$
   p(-x) = (-x)\operatorname{sen}(-x) = (-x)(-\operatorname{sen} x) = x\operatorname{sen} x = p(x)
   $$

**Resultado final:** $p(-x) = p(x)$; el producto de dos funciones impares es par (por ejemplo, $x\operatorname{sen} x$).
