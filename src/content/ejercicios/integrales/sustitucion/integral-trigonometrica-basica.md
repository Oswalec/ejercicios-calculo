---
titulo: "Integral trigonométrica básica"
tema: "integrales"
seccion: "sustitucion"
dificultad: "basico"
metodo: "Sustitución u = 3x"
orden: 2
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int \operatorname{sen}(3x)\,dx
$$

## Solución

1. Sabemos que $\int \operatorname{sen} u\,du = -\cos u + C$. El argumento $3x$ es lo que lo impide; lo llamamos $u$.
2. Cambio de variable:

   $$
   u = 3x \qquad du = 3\,dx \implies dx = \frac{du}{3}
   $$

3. Sustituimos:

   $$
   \int \operatorname{sen}(3x)\,dx = \int \operatorname{sen} u \cdot \frac{du}{3} = \frac{1}{3}\int \operatorname{sen} u\,du
   $$

4. Integramos: $\frac{1}{3}(-\cos u) + C = -\frac{\cos u}{3} + C$.
5. Regresamos a $x$: $-\frac{\cos(3x)}{3} + C$.
6. Comprobación: $\left[-\frac{\cos(3x)}{3}\right]' = -\frac{1}{3} \cdot \left(-\operatorname{sen}(3x)\right) \cdot 3 = \operatorname{sen}(3x)$.

**Resultado final:** $\displaystyle \int \operatorname{sen}(3x)\,dx = -\frac{\cos(3x)}{3} + C$
