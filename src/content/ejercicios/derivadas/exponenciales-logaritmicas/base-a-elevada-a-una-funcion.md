---
titulo: "Derivada de a elevado a una función"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "intermedio"
metodo: "Regla de la cadena: (a^u)' = a^u ln a · u'"
orden: 5
---

## Enunciado

Deriva $f(x) = 10^{x^2 + 1}$.

## Solución

1. Regla de la cadena para una base $a > 0$:

   $$
   \frac{d}{dx}a^{u} = a^{u}\ln a \cdot u'
   $$

2. Aquí $a = 10$; el exponente y su derivada son

   $$
   u = x^2 + 1 \qquad u' = 2x
   $$

3. Sustituimos y ordenamos:

   $$
   f'(x) = 10^{x^2 + 1}\ln 10 \cdot 2x = 2x\ln 10 \cdot 10^{x^2 + 1}
   $$

**Resultado final:** $f'(x) = 2x\ln 10 \cdot 10^{x^2 + 1}$
