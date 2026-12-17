---
titulo: "Sustitución con logaritmo: ln x / x"
tema: "integrales"
seccion: "sustitucion"
dificultad: "basico"
metodo: "Sustitución u = ln x"
orden: 5
---

## Enunciado

Calcula $\displaystyle \int \frac{\ln x}{x}\,dx$, para $x > 0$.

## Solución

1. Idea: $\frac{1}{x}$ es la derivada de $\ln x$, y ambos aparecen en el integrando:

   $$
   \frac{\ln x}{x} = \ln x \cdot \frac{1}{x}
   $$

2. Cambio de variable:

   $$
   u = \ln x \qquad du = \frac{dx}{x}
   $$

3. Sustituimos e integramos:

   $$
   \int \ln x \cdot \frac{dx}{x} = \int u\,du = \frac{u^2}{2} + C
   $$

4. Regresamos a $x$: $\frac{(\ln x)^2}{2} + C$.
5. Comprobación: $\left[\frac{(\ln x)^2}{2}\right]' = \frac{2\ln x}{2} \cdot \frac{1}{x} = \frac{\ln x}{x}$.

**Resultado final:** $\displaystyle \int \frac{\ln x}{x}\,dx = \frac{(\ln x)^2}{2} + C$
