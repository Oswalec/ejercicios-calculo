---
titulo: "Producto de potencias pares de seno y coseno"
tema: "integrales"
seccion: "trigonometricas"
dificultad: "intermedio"
metodo: "Ángulo doble y reducción de potencia"
orden: 4
---

## Enunciado

Calcula $\displaystyle \int \operatorname{sen}^2 x\cos^2 x\,dx$.

## Solución

1. Estrategia: ambas potencias son **pares**, así que no sirve separar un factor. Usamos el seno del ángulo doble, $\operatorname{sen} x\cos x = \frac{1}{2}\operatorname{sen}(2x)$:

   $$
   \operatorname{sen}^2 x\cos^2 x = \left(\operatorname{sen} x\cos x\right)^2 = \frac{1}{4}\operatorname{sen}^2(2x)
   $$

2. Reducción de potencia con ángulo $2x$:

   $$
   \operatorname{sen}^2(2x) = \frac{1 - \cos(4x)}{2} \implies \operatorname{sen}^2 x\cos^2 x = \frac{1 - \cos(4x)}{8}
   $$

3. Integramos término a término:

   $$
   \int \frac{1 - \cos(4x)}{8}\,dx = \frac{1}{8}\left(x - \frac{\operatorname{sen}(4x)}{4}\right) = \frac{x}{8} - \frac{\operatorname{sen}(4x)}{32} + C
   $$

4. Comprobación: $\left(\frac{x}{8} - \frac{\operatorname{sen}(4x)}{32}\right)' = \frac{1 - \cos(4x)}{8}$, que es el integrando reescrito.

**Resultado final:** $\displaystyle \int \operatorname{sen}^2 x\cos^2 x\,dx = \frac{x}{8} - \frac{\operatorname{sen}(4x)}{32} + C$
