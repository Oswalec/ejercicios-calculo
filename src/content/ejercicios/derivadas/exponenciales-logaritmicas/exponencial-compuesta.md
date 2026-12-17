---
titulo: "Derivada de e elevado a una función"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "basico"
metodo: "Regla de la cadena: (e^u)' = e^u u'"
orden: 4
---

## Enunciado

Deriva $f(x) = e^{x^2 - 3x}$.

## Solución

1. Regla de la cadena para la exponencial:

   $$
   \frac{d}{dx}e^{u} = e^{u} \cdot u'
   $$

   La exponencial se copia igual y se multiplica por la derivada del exponente.
2. Exponente y su derivada:

   $$
   u = x^2 - 3x \qquad u' = 2x - 3
   $$

3. Sustituimos: $f'(x) = e^{x^2 - 3x} \cdot (2x - 3) = (2x - 3)e^{x^2 - 3x}$.

**Resultado final:** $f'(x) = (2x - 3)e^{x^2 - 3x}$
