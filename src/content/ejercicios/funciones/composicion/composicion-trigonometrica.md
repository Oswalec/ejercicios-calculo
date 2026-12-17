---
titulo: "Composición con una función trigonométrica"
tema: "funciones"
seccion: "composicion"
dificultad: "basico"
metodo: "Composición e identidad del seno de una suma"
orden: 6
---

## Enunciado

Sean $f(x) = \operatorname{sen} x$ y $g(x) = 2x + \pi$. Halla $(f \circ g)(x)$ y simplifícala.

## Solución

1. **Componemos**:

   $$
   (f \circ g)(x) = f(2x + \pi) = \operatorname{sen}(2x + \pi)
   $$

2. **Seno de una suma**:

   $$
   \operatorname{sen}(a + b) = \operatorname{sen} a\cos b + \cos a\operatorname{sen} b
   $$

3. **Aplicamos** con $a = 2x$, $b = \pi$, usando $\cos\pi = -1$ y $\operatorname{sen}\pi = 0$:

   $$
   \operatorname{sen}(2x + \pi) = \operatorname{sen}(2x)(-1) + \cos(2x)(0) = -\operatorname{sen}(2x)
   $$

4. El dominio es $\mathbb{R}$. **Comprobación** en $x = \frac{\pi}{4}$: $\operatorname{sen}\left(\frac{3\pi}{2}\right) = -1$ y $-\operatorname{sen}\left(\frac{\pi}{2}\right) = -1$.

**Resultado final:** $(f \circ g)(x) = -\operatorname{sen}(2x)$
