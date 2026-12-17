---
titulo: "Una derivada sorprendente con arcotangente"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "avanzado"
metodo: "Regla de la cadena, regla del cociente y simplificación"
orden: 10
---

## Enunciado

Deriva y simplifica, para $x \neq 1$:

$$
f(x) = \arctan\left(\frac{1 + x}{1 - x}\right)
$$

## Solución

1. Regla de la cadena para el arcotangente, con $u = \frac{1 + x}{1 - x}$:

   $$
   f'(x) = \frac{u'}{1 + u^2}
   $$

2. Derivada del argumento, con la regla del cociente:

   $$
   u' = \frac{1 \cdot (1 - x) - (1 + x)(-1)}{(1 - x)^2} = \frac{2}{(1 - x)^2}
   $$

3. Denominador $1 + u^2$, con denominador común:

   $$
   1 + u^2 = \frac{(1 - x)^2 + (1 + x)^2}{(1 - x)^2} = \frac{2 + 2x^2}{(1 - x)^2} = \frac{2\left(1 + x^2\right)}{(1 - x)^2}
   $$

4. Dividimos; se cancelan $2$ y $(1 - x)^2$:

   $$
   f'(x) = \frac{2}{(1 - x)^2} \cdot \frac{(1 - x)^2}{2\left(1 + x^2\right)} = \frac{1}{1 + x^2}
   $$

5. Interpretación: es la misma derivada que la de $\arctan x$, así que en cada intervalo $(-\infty, 1)$ y $(1, \infty)$, $f(x)$ y $\arctan x$ difieren en una constante.

**Resultado final:** $f'(x) = \dfrac{1}{1 + x^2}$, para $x \neq 1$.
