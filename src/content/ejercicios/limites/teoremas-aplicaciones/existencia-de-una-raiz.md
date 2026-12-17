---
titulo: "Existencia de una raíz con límites y Bolzano"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "intermedio"
metodo: "Continuidad mediante límites y teorema de Bolzano"
orden: 7
---

## Enunciado

Demuestra que la ecuación

$$
x^3 + x - 1 = 0
$$

tiene al menos una solución en el intervalo $(0, 1)$ y localízala en un intervalo de longitud $\frac{1}{4}$.

## Solución

1. **Continuidad**: $f(x) = x^3 + x - 1$ es un polinomio, así que $\lim_{x \to a} f(x) = f(a)$ para todo $a$; en particular, es continua en $[0, 1]$.
2. **Teorema de Bolzano**: si $f$ es continua en $[a, b]$ y $f(a)$ y $f(b)$ tienen signos opuestos, existe $c \in (a, b)$ con $f(c) = 0$.
3. **Signos en los extremos**: $f(0) = -1 < 0$ y $f(1) = 1 > 0$. Hay al menos una raíz en $(0, 1)$.
4. **Bisección** para acotarla:

   | Intervalo | Punto medio $m$ | $f(m)$ | Nuevo intervalo |
   | --- | --- | --- | --- |
   | $(0, 1)$ | $0.5$ | $-0.375 < 0$ | $(0.5, 1)$ |
   | $(0.5, 1)$ | $0.75$ | $0.171875 > 0$ | $(0.5, 0.75)$ |

5. **Resultado**: el intervalo $(0.5, 0.75)$ tiene longitud $\frac{1}{4}$ y contiene la raíz (hay cambio de signo en sus extremos).

**Resultado final:** La ecuación tiene una raíz en $(0, 1)$; más precisamente, en $(0.5,\ 0.75)$.
