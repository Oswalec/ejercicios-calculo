---
titulo: "Período de una suma de funciones trigonométricas"
tema: "funciones"
seccion: "tipos-de-funciones"
dificultad: "intermedio"
metodo: "Mínimo común múltiplo de los períodos"
orden: 5
---

## Enunciado

Halla un período de

$$
f(x) = \operatorname{sen}(3x) + \cos(2x)
$$

## Solución

1. **Periodo de $\operatorname{sen}(bx)$ y $\cos(bx)$**:

   $$
   T = \frac{2\pi}{|b|}
   $$

2. **Periodo de cada sumando**:

   | Sumando | $b$ | Periodo |
   | --- | --- | --- |
   | $\operatorname{sen}(3x)$ | $3$ | $\frac{2\pi}{3}$ |
   | $\cos(2x)$ | $2$ | $\pi$ |

3. **Periodo de la suma**: un número que sea múltiplo entero de ambos periodos. El menor es

   $$
   2\pi = 3 \cdot \frac{2\pi}{3} = 2 \cdot \pi
   $$

4. **Verificación**:

   $$
   f(x + 2\pi) = \operatorname{sen}(3x + 6\pi) + \cos(2x + 4\pi) = \operatorname{sen}(3x) + \cos(2x) = f(x)
   $$

**Resultado final:** $T = 2\pi$ es un período de $f$ (el menor múltiplo común de $\frac{2\pi}{3}$ y $\pi$).
