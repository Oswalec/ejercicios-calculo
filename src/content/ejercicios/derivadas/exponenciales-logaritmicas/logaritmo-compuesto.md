---
titulo: "Derivada del logaritmo de una función"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "basico"
metodo: "Regla de la cadena: (ln u)' = u'/u"
orden: 7
---

## Enunciado

Deriva $f(x) = \ln\left(x^2 + 4x + 5\right)$.

## Solución

1. Dominio: $x^2 + 4x + 5 = (x + 2)^2 + 1 > 0$ para todo $x$, así que $f$ está definida en $\mathbb{R}$.
2. Regla de la cadena para el logaritmo:

   $$
   \frac{d}{dx}\ln u = \frac{u'}{u}
   $$

   «la derivada del argumento entre el argumento».
3. Argumento y su derivada:

   $$
   u = x^2 + 4x + 5 \qquad u' = 2x + 4
   $$

4. Sustituimos: $f'(x) = \frac{2x + 4}{x^2 + 4x + 5}$.

**Resultado final:** $f'(x) = \dfrac{2x + 4}{x^2 + 4x + 5}$
