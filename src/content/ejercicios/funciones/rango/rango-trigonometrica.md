---
titulo: "Rango de una función seno transformada"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Acotación del seno"
orden: 9
---

## Enunciado

Halla el rango de

$$
f(x) = 3\operatorname{sen}(2x) - 1
$$

## Solución

1. **Punto de partida**: para todo $x$, el seno está entre $-1$ y $1$ y toma todos esos valores:

   $$
   -1 \le \operatorname{sen}(2x) \le 1
   $$

2. **Multiplicamos por $3$**:

   $$
   -3 \le 3\operatorname{sen}(2x) \le 3
   $$

3. **Restamos $1$**:

   $$
   -4 \le 3\operatorname{sen}(2x) - 1 \le 2
   $$

4. **Los extremos se alcanzan**: $-4$ cuando $\operatorname{sen}(2x) = -1$ (por ejemplo, $x = -\frac{\pi}{4}$) y $2$ cuando $\operatorname{sen}(2x) = 1$ (por ejemplo, $x = \frac{\pi}{4}$).

**Resultado final:** $\operatorname{Ran} f = [-4, 2]$
