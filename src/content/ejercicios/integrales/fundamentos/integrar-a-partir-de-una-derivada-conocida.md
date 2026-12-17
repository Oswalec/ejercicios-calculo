---
titulo: "Integrar leyendo al revés una derivada conocida"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Relación entre derivación e integración"
orden: 9
---

## Enunciado

Sabiendo que $\dfrac{d}{dx}\arctan x = \dfrac{1}{1 + x^2}$ y que $\dfrac{d}{dx}\operatorname{arcsen} x = \dfrac{1}{\sqrt{1 - x^2}}$, calcula

$$
\int \frac{dx}{1 + x^2} \qquad \text{y} \qquad \int \frac{5\,dx}{\sqrt{1 - x^2}}
$$

## Solución

1. Principio: si $F'(x) = f(x)$, entonces

   $$
   \int f(x)\,dx = F(x) + C
   $$

   Cada fórmula de derivación, leída al revés, da una fórmula de integración.
2. Como $(\arctan x)' = \frac{1}{1 + x^2}$:

   $$
   \int \frac{dx}{1 + x^2} = \arctan x + C
   $$

3. Como $(\operatorname{arcsen} x)' = \frac{1}{\sqrt{1 - x^2}}$, sacando la constante $5$ por linealidad:

   $$
   \int \frac{5\,dx}{\sqrt{1 - x^2}} = 5\int \frac{dx}{\sqrt{1 - x^2}} = 5\operatorname{arcsen} x + C, \quad |x| < 1
   $$

4. Comprobación: $(5\operatorname{arcsen} x)' = \frac{5}{\sqrt{1 - x^2}}$.

**Resultado final:** $\arctan x + C$ y $5\operatorname{arcsen} x + C$
