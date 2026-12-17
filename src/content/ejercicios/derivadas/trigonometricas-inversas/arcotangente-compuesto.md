---
titulo: "Arcotangente de x²"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "basico"
metodo: "Regla de la cadena con arctan u"
orden: 8
---

## Enunciado

Deriva $f(x) = \arctan\left(x^2\right)$.

## Solución

1. Regla de la cadena para el arcotangente:

   $$
   \frac{d}{dx}\arctan u = \frac{u'}{1 + u^2}
   $$

2. Argumento y su derivada:

   $$
   u = x^2 \qquad u' = 2x
   $$

3. Sustituimos, con $u^2 = \left(x^2\right)^2 = x^4$:

   $$
   f'(x) = \frac{2x}{1 + x^4}
   $$

**Resultado final:** $f'(x) = \dfrac{2x}{1 + x^4}$
