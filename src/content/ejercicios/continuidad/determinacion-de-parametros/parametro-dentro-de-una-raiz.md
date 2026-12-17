---
titulo: "Parámetro dentro de una raíz para que exista el límite"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "avanzado"
metodo: "Condición de indeterminación 0/0 y racionalización"
orden: 10
---

## Enunciado

Halla $a$ y $k$ para que sea continua en $x = 1$:

$$
f(x) = \begin{cases} \dfrac{\sqrt{x + a} - 3}{x - 1}, & x \neq 1 \\ k, & x = 1 \end{cases}
$$

## Solución

1. **Condición necesaria**: el denominador tiende a $0$, así que para que el límite sea finito el numerador también debe tender a $0$:

   $$
   \sqrt{1 + a} - 3 = 0 \implies 1 + a = 9 \implies a = 8
   $$

2. **Racionalizamos** con $a = 8$ (conjugado $\sqrt{x + 8} + 3$):

   $$
   \frac{\sqrt{x + 8} - 3}{x - 1} = \frac{(x + 8) - 9}{(x - 1)\left(\sqrt{x + 8} + 3\right)} = \frac{1}{\sqrt{x + 8} + 3}, \qquad x \neq 1
   $$

3. **Límite**:

   $$
   \lim_{x \to 1} \frac{1}{\sqrt{x + 8} + 3} = \frac{1}{3 + 3} = \frac{1}{6}
   $$

4. **Valor para la continuidad**: $k = \frac{1}{6}$.

**Resultado final:** $a = 8$ y $k = \dfrac{1}{6}$
