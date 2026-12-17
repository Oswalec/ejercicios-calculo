---
titulo: "Segunda derivada de la función inversa"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "avanzado"
metodo: "Derivación de la fórmula de la inversa con la regla de la cadena"
orden: 9
---

## Enunciado

Sea $f(x) = x^3 + x$ y $g = f^{-1}$. Demuestra que $g''(b) = -\dfrac{f''(a)}{\left[f'(a)\right]^3}$, donde $f(a) = b$, y calcula $g''(2)$.

## Solución

1. **Primera derivada de la inversa**:

   $$
   g'(y) = \frac{1}{f'\left(g(y)\right)}
   $$

2. **Derivamos otra vez** con la regla de la cadena (la función interior es $g(y)$):

   $$
   g''(y) = -\frac{f''\left(g(y)\right) \cdot g'(y)}{\left[f'\left(g(y)\right)\right]^2}
   $$

3. **Sustituimos** $g'(y) = \frac{1}{f'(g(y))}$ y escribimos $a = g(y)$:

   $$
   g''(b) = -\frac{f''(a)}{\left[f'(a)\right]^3}
   $$

4. **Datos del ejemplo**: $f(a) = 2$ da $a^3 + a = 2$, es decir, $a = 1$. Además $f'(x) = 3x^2 + 1$ y $f''(x) = 6x$:

   | | Valor en $a = 1$ |
   | --- | --- |
   | $f'(1)$ | $4$ |
   | $f''(1)$ | $6$ |

5. **Resultado**:

   $$
   g''(2) = -\frac{6}{4^3} = -\frac{6}{64} = -\frac{3}{32}
   $$

   El signo negativo indica que la inversa es cóncava hacia abajo cerca de $x = 2$, como se espera al reflejar un tramo cóncavo hacia arriba.

**Resultado final:** $g''(2) = -\dfrac{3}{32}$
