---
titulo: "Rango de una función exponencial transformada"
tema: "funciones"
seccion: "rango"
dificultad: "basico"
metodo: "Rango de e^x y propiedades de las desigualdades"
orden: 7
---

## Enunciado

Halla el rango de

$$
f(x) = 3 - 2e^{x}
$$

## Solución

1. **Punto de partida**: el rango de $e^{x}$ es $(0, \infty)$.
2. **Construimos $f$** a partir de $e^{x}$, siguiendo cada operación:

   | Expresión | Rango | Motivo |
   | --- | --- | --- |
   | $e^{x}$ | $(0, \infty)$ | exponencial |
   | $-2e^{x}$ | $(-\infty, 0)$ | multiplicar por $-2$ invierte la desigualdad |
   | $3 - 2e^{x}$ | $(-\infty, 3)$ | sumar $3$ traslada |

3. **El $3$ no se alcanza**: requeriría $e^{x} = 0$, que es imposible. Es la asíntota horizontal $y = 3$.

**Resultado final:** $\operatorname{Ran} f = (-\infty, 3)$
