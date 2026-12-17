---
titulo: "Integrales que dan funciones trigonométricas inversas"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "Fórmulas inmediatas del arcotangente y el arcoseno"
orden: 9
---

## Enunciado

Calcula $\displaystyle \int \left(\frac{4}{1 + x^2} - \frac{3}{\sqrt{1 - x^2}}\right)dx$, para $|x| < 1$.

## Solución

1. Fórmulas inmediatas:

   $$
   \int \frac{dx}{1 + x^2} = \arctan x + C, \qquad \int \frac{dx}{\sqrt{1 - x^2}} = \operatorname{arcsen} x + C \quad (|x| < 1)
   $$

2. Separamos por linealidad:

   $$
   4\int \frac{dx}{1 + x^2} - 3\int \frac{dx}{\sqrt{1 - x^2}}
   $$

3. Sustituimos las fórmulas: $4\arctan x - 3\operatorname{arcsen} x + C$.
4. Comprobación: $\left(4\arctan x - 3\operatorname{arcsen} x\right)' = \frac{4}{1 + x^2} - \frac{3}{\sqrt{1 - x^2}}$.

**Resultado final:** $4\arctan x - 3\operatorname{arcsen} x + C$
