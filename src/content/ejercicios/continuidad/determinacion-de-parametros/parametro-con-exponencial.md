---
titulo: "Parámetro con el límite exponencial fundamental"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "basico"
metodo: "Límite fundamental (e^u − 1)/u"
orden: 8
---

## Enunciado

Halla $a$ para que sea continua en $x = 0$:

$$
f(x) = \begin{cases} \dfrac{e^{2x} - 1}{x}, & x \neq 0 \\ a, & x = 0 \end{cases}
$$

## Solución

1. **Condición**: para que $f$ sea continua en el punto, el valor asignado debe ser igual al límite:

   $$
   k = f(a) = \lim_{x \to a} f(x)
   $$
2. **Ajustamos** para usar $\lim_{u \to 0} \frac{e^{u} - 1}{u} = 1$:

   $$
   \frac{e^{2x} - 1}{x} = 2 \cdot \frac{e^{2x} - 1}{2x}
   $$

3. **Límite** con $u = 2x \to 0$: $2 \cdot 1 = 2$.
4. **Respuesta**: $a = 2$.

**Resultado final:** $a = 2$
