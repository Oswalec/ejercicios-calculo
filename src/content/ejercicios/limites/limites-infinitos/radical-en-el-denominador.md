---
titulo: "Radical que se anula en el denominador"
tema: "limites"
seccion: "limites-infinitos"
dificultad: "basico"
metodo: "Análisis del dominio y del signo"
orden: 8
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 1^+} \frac{x + 1}{\sqrt{x^2 - 1}}
$$

## Solución

1. **Dominio**: el denominador exige $x^2 - 1 > 0$, es decir, $x < -1$ o $x > 1$. Cerca de $1$ la función solo existe a la derecha.
2. **Numerador**: $x + 1 \to 2 > 0$.
3. **Denominador**: como $x^2 - 1 \to 0^+$, la raíz es positiva y tiende a $0$:

   $$
   \sqrt{x^2 - 1} \to 0^+
   $$

4. **Cociente**: $\frac{2}{0^+}$, positivo entre positivo pequeño, crece sin cota:

   $$
   \lim_{x \to 1^+} \frac{x + 1}{\sqrt{x^2 - 1}} = +\infty
   $$

**Resultado final:** $\displaystyle \lim_{x \to 1^+} \frac{x + 1}{\sqrt{x^2 - 1}} = +\infty$
