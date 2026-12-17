---
titulo: "Comprobar una integral derivando el resultado"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Verificación por derivación"
orden: 3
---

## Enunciado

Comprueba, sin integrar, que

$$
\int x e^{x}\,dx = (x - 1)e^{x} + C
$$

## Solución

1. Criterio: una integral indefinida es correcta si la derivada del resultado es igual al integrando:

   $$
   \int f(x)\,dx = F(x) + C \iff F'(x) = f(x)
   $$

2. Derivamos $F(x) = (x - 1)e^{x}$ con la regla del producto, $(uv)' = u'v + uv'$, con $u = x - 1$ y $v = e^{x}$:

   $$
   F'(x) = 1 \cdot e^{x} + (x - 1)e^{x}
   $$

3. Simplificamos:

   $$
   F'(x) = e^{x} + xe^{x} - e^{x} = xe^{x}
   $$

4. Coincide con el integrando $xe^{x}$, así que la fórmula es correcta (la constante $C$ se anula al derivar).

**Resultado final:** $\dfrac{d}{dx}\left[(x - 1)e^{x} + C\right] = xe^{x}$: la integral es correcta.
