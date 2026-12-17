---
titulo: "Cambio de variable en una potencia"
tema: "integrales"
seccion: "sustitucion"
dificultad: "basico"
metodo: "Sustitución u = x² + 1"
orden: 1
---

## Enunciado

Calcula la siguiente integral indefinida:

$$
\int 2x(x^2 + 1)^5\,dx
$$

## Solución

1. Idea: buscamos una expresión cuya derivada también aparezca en el integrando. Aquí $2x$ es la derivada de $x^2 + 1$.
2. Cambio de variable:

   $$
   u = x^2 + 1 \qquad du = 2x\,dx
   $$

3. Sustituimos: el factor $2x\,dx$ se convierte en $du$ y la potencia en $u^5$:

   $$
   \int (x^2 + 1)^5 \cdot 2x\,dx = \int u^5\,du
   $$

4. Regla de la potencia: $\int u^5\,du = \frac{u^6}{6} + C$.
5. Regresamos a $x$: $\frac{(x^2 + 1)^6}{6} + C$.
6. Comprobación (regla de la cadena): $\left[\frac{(x^2 + 1)^6}{6}\right]' = \frac{6(x^2 + 1)^5 \cdot 2x}{6} = 2x(x^2 + 1)^5$.

**Resultado final:** $\displaystyle \int 2x(x^2 + 1)^5\,dx = \frac{(x^2 + 1)^6}{6} + C$
