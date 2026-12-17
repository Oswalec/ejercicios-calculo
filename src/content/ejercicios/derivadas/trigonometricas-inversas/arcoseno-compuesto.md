---
titulo: "Arcoseno de una función lineal"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "basico"
metodo: "Regla de la cadena con arcsen u"
orden: 7
---

## Enunciado

Deriva $f(x) = \operatorname{arcsen}(3x)$ e indica dónde es válida la derivada.

## Solución

1. Regla de la cadena para el arcoseno:

   $$
   \frac{d}{dx}\operatorname{arcsen} u = \frac{u'}{\sqrt{1 - u^2}}
   $$

2. Argumento y su derivada:

   $$
   u = 3x \qquad u' = 3
   $$

3. Sustituimos, con $u^2 = 9x^2$:

   $$
   f'(x) = \frac{3}{\sqrt{1 - 9x^2}}
   $$

4. Validez: hace falta $1 - 9x^2 > 0$, es decir, $x^2 < \frac{1}{9}$, o sea $|x| < \frac{1}{3}$.

**Resultado final:** $f'(x) = \dfrac{3}{\sqrt{1 - 9x^2}}$, para $|x| < \dfrac{1}{3}$.
