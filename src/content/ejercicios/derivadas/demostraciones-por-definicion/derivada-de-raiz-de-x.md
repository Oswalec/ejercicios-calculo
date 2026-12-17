---
titulo: "Derivada de √x por definición"
tema: "derivadas"
seccion: "demostraciones-por-definicion"
dificultad: "intermedio"
metodo: "Definición de derivada y racionalización"
orden: 7
---

## Enunciado

Demuestra por definición que $\dfrac{d}{dx}\left(\sqrt{x}\right) = \dfrac{1}{2\sqrt{x}}$ para $x > 0$.

## Solución

1. Definición, con $x > 0$ y $h$ pequeño (para que $x + h > 0$):

   $$
   f'(x) = \lim_{h \to 0} \frac{\sqrt{x + h} - \sqrt{x}}{h}
   $$

   Al sustituir $h = 0$ sale $\frac{0}{0}$: hay que transformar.
2. Racionalizamos multiplicando por el conjugado, para usar $(a - b)(a + b) = a^2 - b^2$:

   $$
   \frac{\sqrt{x + h} - \sqrt{x}}{h} \cdot \frac{\sqrt{x + h} + \sqrt{x}}{\sqrt{x + h} + \sqrt{x}} = \frac{(x + h) - x}{h\left(\sqrt{x + h} + \sqrt{x}\right)}
   $$

3. El numerador es $h$; cancelamos con $h \neq 0$:

   $$
   \frac{h}{h\left(\sqrt{x + h} + \sqrt{x}\right)} = \frac{1}{\sqrt{x + h} + \sqrt{x}}
   $$

4. Por la continuidad de la raíz, el límite es

   $$
   \lim_{h \to 0} \frac{1}{\sqrt{x + h} + \sqrt{x}} = \frac{1}{\sqrt{x} + \sqrt{x}} = \frac{1}{2\sqrt{x}}
   $$

**Resultado final:** $\dfrac{d}{dx}\left(\sqrt{x}\right) = \dfrac{1}{2\sqrt{x}}$, para $x > 0$.
