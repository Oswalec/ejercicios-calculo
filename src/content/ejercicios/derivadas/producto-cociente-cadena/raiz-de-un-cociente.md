---
titulo: "Derivada de la raíz de un cociente"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "avanzado"
metodo: "Regla de la cadena y regla del cociente"
orden: 10
---

## Enunciado

Deriva y simplifica, para $x > 1$:

$$
f(x) = \sqrt{\frac{x - 1}{x + 1}}
$$

## Solución

1. Composición: una raíz aplicada a un cociente. Con $u = \frac{x - 1}{x + 1}$ (positiva para $x > 1$), la cadena da

   $$
   f'(x) = \frac{u'}{2\sqrt{u}}
   $$

2. Derivada de la interna con la regla del cociente:

   $$
   u' = \frac{1 \cdot (x + 1) - (x - 1) \cdot 1}{(x + 1)^2} = \frac{2}{(x + 1)^2}
   $$

3. Sustituimos; $\frac{1}{\sqrt{u}} = \sqrt{\frac{x + 1}{x - 1}}$:

   $$
   f'(x) = \frac{2}{(x + 1)^2} \cdot \frac{1}{2}\sqrt{\frac{x + 1}{x - 1}} = \frac{\sqrt{x + 1}}{(x + 1)^2\sqrt{x - 1}}
   $$

4. Simplificamos: como $x + 1 > 0$, $\frac{\sqrt{x + 1}}{(x + 1)^2} = \frac{1}{(x + 1)^{3/2}}$. Entonces

   $$
   f'(x) = \frac{1}{(x + 1)^{3/2}\sqrt{x - 1}}
   $$

**Resultado final:** $f'(x) = \dfrac{1}{(x + 1)^{3/2}\sqrt{x - 1}}$, para $x > 1$.
