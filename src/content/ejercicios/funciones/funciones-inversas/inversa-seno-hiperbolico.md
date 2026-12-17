---
titulo: "Inversa de una función con exponenciales"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "avanzado"
metodo: "Cambio u = e^x y ecuación cuadrática"
orden: 10
---

## Enunciado

Halla la inversa de

$$
f(x) = \frac{e^{x} - e^{-x}}{2}
$$

## Solución

1. **Cambio de variable**: escribimos $y = \frac{e^{x} - e^{-x}}{2}$ y hacemos $u = e^{x} > 0$, de modo que $e^{-x} = \frac{1}{u}$:

   $$
   2y = u - \frac{1}{u}
   $$

2. **Multiplicamos por $u > 0$** y obtenemos una cuadrática en $u$:

   $$
   2yu = u^2 - 1 \implies u^2 - 2yu - 1 = 0
   $$

3. **Fórmula cuadrática**:

   $$
   u = \frac{2y \pm \sqrt{4y^2 + 4}}{2} = y \pm \sqrt{y^2 + 1}
   $$

4. **Elegimos el signo**: como $\sqrt{y^2 + 1} > \sqrt{y^2} \ge y$, la opción con signo menos es negativa. Pero $u = e^{x} > 0$, así que solo vale

   $$
   u = y + \sqrt{y^2 + 1}
   $$

5. **Volvemos a $x$** aplicando logaritmo:

   $$
   e^{x} = y + \sqrt{y^2 + 1} \implies x = \ln\left(y + \sqrt{y^2 + 1}\right), \qquad y \in \mathbb{R}
   $$

   Intercambiando variables se obtiene $f^{-1}$.

**Resultado final:** $f^{-1}(x) = \ln\left(x + \sqrt{x^2 + 1}\right)$, con dominio $\mathbb{R}$.
