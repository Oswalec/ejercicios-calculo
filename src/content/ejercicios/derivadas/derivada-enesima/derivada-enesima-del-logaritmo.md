---
titulo: "Derivada enésima de ln x"
tema: "derivadas"
seccion: "derivada-enesima"
dificultad: "intermedio"
metodo: "Patrón con potencias negativas y factoriales"
orden: 5
---

## Enunciado

Halla la derivada de orden $n$ de $f(x) = \ln x$, para $x > 0$.

## Solución

1. **Primeras derivadas**, escritas como potencias de $x$:

   | $n$ | $f^{(n)}(x)$ | Forma con factorial |
   | --- | --- | --- |
   | $1$ | $x^{-1}$ | $\frac{0!}{x}$ |
   | $2$ | $-x^{-2}$ | $-\frac{1!}{x^2}$ |
   | $3$ | $2x^{-3}$ | $\frac{2!}{x^3}$ |
   | $4$ | $-6x^{-4}$ | $-\frac{3!}{x^4}$ |

2. **Patrón**: el signo alterna empezando en $+$, el numerador es $(n - 1)!$ y el exponente es $n$:

   $$
   f^{(n)}(x) = \frac{(-1)^{n - 1}(n - 1)!}{x^{n}}
   $$

3. **Inducción**: si vale para $n$, derivando $(-1)^{n - 1}(n - 1)!\,x^{-n}$ se obtiene

   $$
   (-1)^{n - 1}(n - 1)! \cdot (-n)x^{-n - 1} = \frac{(-1)^{n}\,n!}{x^{n + 1}}
   $$

   que es la fórmula para $n + 1$.

**Resultado final:** $f^{(n)}(x) = \dfrac{(-1)^{n - 1}(n - 1)!}{x^{n}}$
