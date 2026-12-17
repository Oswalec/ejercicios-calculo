---
titulo: "Indeterminación 0/0 con un binomio al cuadrado"
tema: "limites"
seccion: "limites-algebraicos"
dificultad: "basico"
metodo: "Desarrollo de producto notable"
orden: 5
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{h \to 0} \frac{(3 + h)^2 - 9}{h}
$$

## Solución

1. **Sustitución directa**: numerador $9 - 9 = 0$ y denominador $0$. Es $\frac{0}{0}$.
2. **Desarrollamos** el binomio al cuadrado, $(a + b)^2 = a^2 + 2ab + b^2$:

   $$
   (3 + h)^2 = 9 + 6h + h^2
   $$

3. **Numerador**: el $9$ se cancela y factorizamos $h$:

   $$
   9 + 6h + h^2 - 9 = 6h + h^2 = h(6 + h)
   $$

4. **Simplificamos** para $h \neq 0$:

   $$
   \frac{h(6 + h)}{h} = 6 + h
   $$

5. **Sustituimos** $h = 0$: $6 + 0 = 6$. Es la derivada de $x^2$ en $x = 3$.

**Resultado final:** $\displaystyle \lim_{h \to 0} \frac{(3 + h)^2 - 9}{h} = 6$
