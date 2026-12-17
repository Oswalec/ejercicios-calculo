---
titulo: "Verificar que una función es antiderivada de otra"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Definición de antiderivada: F' = f"
orden: 1
---

## Enunciado

¿Es $F(x) = x^3 + 2x - 7$ una antiderivada de $f(x) = 3x^2 + 2$?

## Solución

1. Definición: $F$ es una antiderivada (o primitiva) de $f$ en un intervalo si

   $$
   F'(x) = f(x) \quad \text{para todo } x \text{ del intervalo}
   $$

2. Derivamos término a término con la regla de la potencia:

   $$
   F'(x) = \frac{d}{dx}\left(x^3\right) + \frac{d}{dx}(2x) - \frac{d}{dx}(7) = 3x^2 + 2 - 0
   $$

3. Comparamos: $F'(x) = 3x^2 + 2 = f(x)$ para todo $x \in \mathbb{R}$.
4. La constante $-7$ desaparece al derivar. Por eso cualquier $x^3 + 2x + C$ también es antiderivada de $f$.

**Resultado final:** Sí, $F'(x) = 3x^2 + 2 = f(x)$.
