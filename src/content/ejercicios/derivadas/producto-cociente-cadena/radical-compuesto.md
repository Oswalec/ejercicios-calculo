---
titulo: "Derivada de un radical compuesto"
tema: "derivadas"
seccion: "producto-cociente-cadena"
dificultad: "basico"
metodo: "Regla de la cadena con la raíz cuadrada"
orden: 7
---

## Enunciado

Deriva $f(x) = \sqrt{x^2 + 5x}$.

## Solución

1. Escribimos la raíz como potencia:

   $$
   f(x) = \left(x^2 + 5x\right)^{1/2}, \qquad u = x^2 + 5x
   $$

2. Regla de la cadena para potencias:

   $$
   f'(x) = \frac{1}{2}u^{-1/2} \cdot u' = \frac{u'}{2\sqrt{u}}
   $$

3. Derivada de la interna: $u' = 2x + 5$.
4. Sustituimos:

   $$
   f'(x) = \frac{2x + 5}{2\sqrt{x^2 + 5x}}
   $$

   válida donde $x^2 + 5x > 0$ (el denominador no puede ser $0$).

**Resultado final:** $f'(x) = \dfrac{2x + 5}{2\sqrt{x^2 + 5x}}$
