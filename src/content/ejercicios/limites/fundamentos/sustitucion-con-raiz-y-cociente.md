---
titulo: "Sustitución directa en una función con raíz y cociente"
tema: "limites"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Continuidad y sustitución directa"
orden: 4
---

## Enunciado

Calcula el siguiente límite, justificando por qué se puede sustituir directamente:

$$
\lim_{x \to 3} \frac{\sqrt{x + 1}\,\left(x^2 - 2x\right)}{x + 2}
$$

## Solución

1. **Por qué se puede sustituir**: la función combina funciones continuas, cada una con su condición:

   | Parte | Continua donde | En $x = 3$ |
   | --- | --- | --- |
   | $\sqrt{x + 1}$ | $x + 1 \ge 0$ | $4 > 0$ |
   | $x^2 - 2x$ | todo $\mathbb{R}$ | sí |
   | cociente entre $x + 2$ | $x + 2 \neq 0$ | $5 \neq 0$ |

   Todas se cumplen: la función es continua en $3$ y el límite es su valor.
2. **Sustituimos** cada parte:

   $$
   \sqrt{3 + 1} = 2, \qquad 3^2 - 2(3) = 3, \qquad 3 + 2 = 5
   $$

3. **Resultado**:

   $$
   \lim_{x \to 3} \frac{\sqrt{x + 1}\,\left(x^2 - 2x\right)}{x + 2} = \frac{2 \cdot 3}{5} = \frac{6}{5}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 3} \frac{\sqrt{x + 1}\,(x^2 - 2x)}{x + 2} = \frac{6}{5}$
