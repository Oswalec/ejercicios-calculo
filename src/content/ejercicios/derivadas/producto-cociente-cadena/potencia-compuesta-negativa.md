---
titulo: "Potencia compuesta con exponente negativo"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "basico"
metodo: "Regla de la cadena para potencias"
orden: 6
---

## Enunciado

Deriva

$$
f(x) = \frac{1}{(x^3 - 2x)^2}
$$

## Solución

1. Reescribimos como potencia negativa para no usar la regla del cociente:

   $$
   f(x) = \left(x^3 - 2x\right)^{-2}
   $$

2. Regla de la cadena para potencias:

   $$
   \frac{d}{dx}\left[u^n\right] = nu^{n-1} \cdot u'
   $$

   con $u = x^3 - 2x$ y $n = -2$.
3. Derivada de la interna: $u' = 3x^2 - 2$.
4. Aplicamos (el exponente baja de $-2$ a $-3$):

   $$
   f'(x) = -2\left(x^3 - 2x\right)^{-3}\left(3x^2 - 2\right) = -\frac{2\left(3x^2 - 2\right)}{\left(x^3 - 2x\right)^3}
   $$

**Resultado final:** $f'(x) = -\dfrac{2(3x^2 - 2)}{(x^3 - 2x)^3}$
