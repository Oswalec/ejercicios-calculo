---
titulo: "Integrales exponenciales inmediatas"
tema: "integrales"
seccion: "integrales-inmediatas"
dificultad: "basico"
metodo: "∫eˣ dx = eˣ y ∫aˣ dx = aˣ/ln a"
orden: 6
---

## Enunciado

Calcula $\displaystyle \int \left(e^{x} + 2^{x}\right)dx$.

## Solución

1. Fórmulas:

   $$
   \int e^{x}\,dx = e^{x} + C, \qquad \int a^{x}\,dx = \frac{a^{x}}{\ln a} + C \quad (a > 0,\ a \neq 1)
   $$

   La segunda sale de $(a^{x})' = a^{x}\ln a$: hay que dividir entre $\ln a$.
2. Primer término: $\int e^{x}\,dx = e^{x}$.
3. Segundo término, con $a = 2$: $\int 2^{x}\,dx = \frac{2^{x}}{\ln 2}$.
4. Sumamos: $e^{x} + \frac{2^{x}}{\ln 2} + C$.
5. Comprobación: $\left(\frac{2^{x}}{\ln 2}\right)' = \frac{2^{x}\ln 2}{\ln 2} = 2^{x}$.

**Resultado final:** $\displaystyle \int \left(e^{x} + 2^{x}\right)dx = e^{x} + \frac{2^{x}}{\ln 2} + C$
