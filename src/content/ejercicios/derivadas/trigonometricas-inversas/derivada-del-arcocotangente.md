---
titulo: "Derivada del arcocotangente"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "basico"
metodo: "Identidad arctan x + arccot x = π/2"
orden: 4
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\operatorname{arccot} x = -\dfrac{1}{1 + x^2}$.

## Solución

1. Con la definición usual ($\operatorname{arccot} x \in (0, \pi)$), para todo $x$:

   $$
   \arctan x + \operatorname{arccot} x = \frac{\pi}{2}
   $$

2. Despejamos:

   $$
   \operatorname{arccot} x = \frac{\pi}{2} - \arctan x
   $$

3. Derivamos, con $(\arctan x)' = \frac{1}{1 + x^2}$:

   $$
   \frac{d}{dx}\operatorname{arccot} x = 0 - \frac{1}{1 + x^2} = -\frac{1}{1 + x^2}
   $$

**Resultado final:** $\dfrac{d}{dx}\operatorname{arccot} x = -\dfrac{1}{1 + x^2}$
