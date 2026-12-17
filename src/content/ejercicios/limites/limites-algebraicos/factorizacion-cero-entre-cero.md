---
titulo: "Indeterminación 0/0 por factorización"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "basico"
metodo: "Factorización por diferencia de cuadrados"
orden: 1
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 3} \frac{x^2 - 9}{x - 3}
$$

## Solución

1. **Sustitución directa**:

   $$
   \frac{3^2 - 9}{3 - 3} = \frac{0}{0}
   $$

   Sustituimos directamente: numerador $\to 0$ y denominador $\to 0$. Es la indeterminación $\frac{0}{0}$, que indica que hay un factor común que se anula; hay que simplificar antes de sustituir.
2. **Factorizamos** el numerador (diferencia de cuadrados):

   $$
   x^2 - 9 = (x - 3)(x + 3)
   $$

3. **Simplificamos**: como $x \to 3$ pero $x \neq 3$, el factor $x - 3$ no es cero:

   $$
   \frac{(x - 3)(x + 3)}{x - 3} = x + 3
   $$

4. **Sustituimos** en la expresión simplificada:

   $$
   \lim_{x \to 3} (x + 3) = 6
   $$

**Resultado final:** $\displaystyle \lim_{x \to 3} \frac{x^2 - 9}{x - 3} = 6$
