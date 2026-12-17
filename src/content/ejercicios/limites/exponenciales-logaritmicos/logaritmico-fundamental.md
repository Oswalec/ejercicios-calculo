---
titulo: "Límite fundamental logarítmico con argumento 5x"
tema: "limites"
seccion: "exponenciales-logaritmicos"
dificultad: "basico"
metodo: "Límite fundamental ln(1 + u)/u"
orden: 3
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\ln(1 + 5x)}{x}
$$

## Solución

1. **Sustitución directa**: $\frac{\ln 1}{0} = \frac{0}{0}$. (Cerca de $0$, $1 + 5x > 0$, así que la función está definida.)
2. **Límite fundamental logarítmico**:

   $$
   \lim_{u \to 0} \frac{\ln(1 + u)}{u} = 1
   $$

3. **Ajustamos**: dentro del logaritmo hay $5x$, así que multiplicamos y dividimos por $5$:

   $$
   \frac{\ln(1 + 5x)}{x} = 5 \cdot \frac{\ln(1 + 5x)}{5x}
   $$

4. **Aplicamos** con $u = 5x \to 0$: $5 \cdot 1 = 5$.

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\ln(1 + 5x)}{x} = 5$
