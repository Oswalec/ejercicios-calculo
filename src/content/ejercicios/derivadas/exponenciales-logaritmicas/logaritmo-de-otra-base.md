---
titulo: "Derivada de un logaritmo de base 2"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "intermedio"
metodo: "Cambio de base y regla de la cadena"
orden: 8
---

## Enunciado

Deriva $f(x) = \log_2(3x + 1)$, para $x > -\dfrac{1}{3}$.

## Solución

1. Cambio de base: un logaritmo en base $2$ es un logaritmo natural dividido entre la constante $\ln 2$:

   $$
   \log_2 u = \frac{\ln u}{\ln 2} \implies f(x) = \frac{1}{\ln 2}\ln(3x + 1)
   $$

2. Derivamos con la regla $\frac{d}{dx}\ln u = \frac{u'}{u}$, con $u = 3x + 1$ y $u' = 3$:

   $$
   \frac{d}{dx}\ln(3x + 1) = \frac{3}{3x + 1}
   $$

3. La constante $\frac{1}{\ln 2}$ se queda multiplicando:

   $$
   f'(x) = \frac{1}{\ln 2} \cdot \frac{3}{3x + 1} = \frac{3}{(3x + 1)\ln 2}
   $$

**Resultado final:** $f'(x) = \dfrac{3}{(3x + 1)\ln 2}$
