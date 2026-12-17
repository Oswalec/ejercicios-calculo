---
titulo: "Fracción con raíz en el denominador"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "intermedio"
metodo: "Reescritura con exponentes fraccionarios"
orden: 9
---

## Enunciado

Deriva

$$
f(x) = \frac{x^2 + 1}{\sqrt{x}}
$$

## Solución

1. Dividimos cada término entre $\sqrt{x} = x^{1/2}$ ($x > 0$), restando exponentes:

   $$
   f(x) = \frac{x^2}{x^{1/2}} + \frac{1}{x^{1/2}} = x^{3/2} + x^{-1/2}
   $$

2. Regla de la potencia en cada término:

   $$
   \frac{d}{dx}\left(x^{3/2}\right) = \frac{3}{2}x^{1/2}, \qquad \frac{d}{dx}\left(x^{-1/2}\right) = -\frac{1}{2}x^{-3/2}
   $$

3. Volvemos a radicales ($x^{3/2} = x\sqrt{x}$):

   $$
   f'(x) = \frac{3}{2}\sqrt{x} - \frac{1}{2x\sqrt{x}}
   $$

4. Con denominador común $2x\sqrt{x}$ (el primer término se multiplica por $\frac{2x}{2x}$):

   $$
   f'(x) = \frac{3x^2 - 1}{2x\sqrt{x}}
   $$

**Resultado final:** $f'(x) = \dfrac{3}{2}\sqrt{x} - \dfrac{1}{2x\sqrt{x}} = \dfrac{3x^2 - 1}{2x\sqrt{x}}$
