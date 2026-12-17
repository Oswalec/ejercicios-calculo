---
titulo: "Parámetro con el límite trigonométrico fundamental"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "basico"
metodo: "Límite fundamental sen u / u"
orden: 7
---

## Enunciado

Halla $k$ para que sea continua en $x = 0$:

$$
f(x) = \begin{cases} \dfrac{\operatorname{sen}(3x)}{x}, & x \neq 0 \\ k, & x = 0 \end{cases}
$$

## Solución

1. **Condición**: para que $f$ sea continua en el punto, el valor asignado debe ser igual al límite:

   $$
   k = f(a) = \lim_{x \to a} f(x)
   $$
2. **Ajustamos** para usar $\lim_{u \to 0} \frac{\operatorname{sen} u}{u} = 1$:

   $$
   \frac{\operatorname{sen}(3x)}{x} = 3 \cdot \frac{\operatorname{sen}(3x)}{3x}
   $$

3. **Límite** con $u = 3x \to 0$: $3 \cdot 1 = 3$.
4. **Respuesta**: $k = 3$.

**Resultado final:** $k = 3$
