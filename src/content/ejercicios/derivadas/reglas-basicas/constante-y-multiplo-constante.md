---
titulo: "Regla de la constante y del múltiplo constante"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "basico"
metodo: "Reglas de la constante, del múltiplo constante y de la potencia"
orden: 2
---

## Enunciado

Deriva $f(x) = \pi^2 + 4x^3$.

## Solución

1. Reglas: la derivada de una constante es $0$, y una constante que multiplica sale de la derivada:

   $$
   \frac{d}{dx}(c) = 0, \qquad \frac{d}{dx}\left[cf(x)\right] = c\,f'(x)
   $$

2. $\pi^2 \approx 9.87$ es un número fijo (no depende de $x$): su derivada es $0$. Cuidado: no es $2\pi$.
3. Segundo término, con el múltiplo constante y la regla de la potencia:

   $$
   \frac{d}{dx}\left(4x^3\right) = 4 \cdot 3x^2 = 12x^2
   $$

4. Sumamos: $f'(x) = 0 + 12x^2 = 12x^2$.

**Resultado final:** $f'(x) = 12x^2$
