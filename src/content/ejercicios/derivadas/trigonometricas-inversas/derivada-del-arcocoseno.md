---
titulo: "Derivada del arcocoseno"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "basico"
metodo: "Identidad arcsen x + arccos x = π/2"
orden: 2
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\arccos x = -\dfrac{1}{\sqrt{1 - x^2}}$ para $-1 < x < 1$.

## Solución

1. Para $x \in [-1, 1]$, el arcoseno y el arcocoseno son ángulos complementarios:

   $$
   \operatorname{arcsen} x + \arccos x = \frac{\pi}{2}
   $$

2. Despejamos el arcocoseno:

   $$
   \arccos x = \frac{\pi}{2} - \operatorname{arcsen} x
   $$

3. Derivamos: $\frac{\pi}{2}$ es constante y ya conocemos la derivada del arcoseno:

   $$
   \frac{d}{dx}\arccos x = 0 - \frac{1}{\sqrt{1 - x^2}} = -\frac{1}{\sqrt{1 - x^2}}
   $$

4. El signo menos indica que el arcocoseno es decreciente en $(-1, 1)$.

**Resultado final:** $\dfrac{d}{dx}\arccos x = -\dfrac{1}{\sqrt{1 - x^2}}$
