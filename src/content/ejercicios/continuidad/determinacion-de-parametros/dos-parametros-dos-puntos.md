---
titulo: "Dos parámetros y continuidad en dos puntos"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "avanzado"
metodo: "Sistema de ecuaciones por continuidad en cada empalme"
orden: 3
---

## Enunciado

Halla $a$ y $b$ para que sea continua en $\mathbb{R}$:

$$
f(x) = \begin{cases} ax + b, & x < 1 \\ x^2 + 2, & 1 \le x \le 2 \\ bx + a, & x > 2 \end{cases}
$$

## Solución

1. **Dónde revisar**: cada tramo es un polinomio, así que basta imponer continuidad en $x = 1$ y $x = 2$. Dos incógnitas, dos condiciones.
2. **En $x = 1$**: $f(1) = 1 + 2 = 3$ (tramo del medio) y el límite izquierdo es $a + b$:

   $$
   a + b = 3
   $$

3. **En $x = 2$**: $f(2) = 4 + 2 = 6$ y el límite derecho es $2b + a$:

   $$
   a + 2b = 6
   $$

4. **Resolvemos el sistema**: restando la primera ecuación de la segunda, $b = 3$; luego $a = 0$.
5. **Comprobación**:

   | Punto | Izquierda | Valor | Derecha |
   | --- | --- | --- | --- |
   | $x = 1$ | $0 + 3 = 3$ | $3$ | $3$ |
   | $x = 2$ | $6$ | $6$ | $2(3) + 0 = 6$ |

**Resultado final:** $a = 0$ y $b = 3$
