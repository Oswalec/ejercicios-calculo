---
titulo: "Derivada con potencias negativas"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "basico"
metodo: "Reescritura con exponentes negativos y regla de la potencia"
orden: 3
---

## Enunciado

Deriva

$$
f(x) = \frac{3}{x^2} - \frac{2}{x}
$$

## Solución

1. Para usar la regla de la potencia, escribimos las fracciones con exponentes negativos ($x \neq 0$):

   $$
   f(x) = 3x^{-2} - 2x^{-1}
   $$

2. La regla de la potencia, $\frac{d}{dx}\left(x^n\right) = nx^{n-1}$, vale también para exponentes negativos (el exponente baja en $1$: $-2 \to -3$):

   $$
   \frac{d}{dx}\left(3x^{-2}\right) = 3(-2)x^{-3} = -6x^{-3}, \qquad \frac{d}{dx}\left(-2x^{-1}\right) = -2(-1)x^{-2} = 2x^{-2}
   $$

3. Sumamos y volvemos a fracciones: $f'(x) = -\frac{6}{x^3} + \frac{2}{x^2}$.

**Resultado final:** $f'(x) = -\dfrac{6}{x^3} + \dfrac{2}{x^2}$
