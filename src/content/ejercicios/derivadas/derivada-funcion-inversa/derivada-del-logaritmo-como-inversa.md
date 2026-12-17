---
titulo: "La derivada de ln x a partir de la de eˣ"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "intermedio"
metodo: "Teorema de la función inversa en forma general"
orden: 8
---

## Enunciado

Usando que $\ln x$ es la inversa de $e^{x}$ y que $\left(e^{x}\right)' = e^{x}$, demuestra que $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$ para $x > 0$.

## Solución

1. **Forma general del teorema**: si $g = f^{-1}$, entonces

   $$
   g'(x) = \frac{1}{f'\left(g(x)\right)}
   $$

2. **Identificamos**: $f(x) = e^{x}$, con $f'(x) = e^{x}$, y $g(x) = \ln x$, definida para $x > 0$.
3. **Sustituimos**:

   $$
   \frac{d}{dx}\ln x = \frac{1}{f'(\ln x)} = \frac{1}{e^{\ln x}}
   $$

4. **Simplificamos** con $e^{\ln x} = x$:

   $$
   \frac{d}{dx}\ln x = \frac{1}{x}
   $$

5. **Hipótesis**: $f'(\ln x) = x \neq 0$ para $x > 0$, así que el teorema se aplica en todo el dominio.

**Resultado final:** $\dfrac{d}{dx}\ln x = \dfrac{1}{x}$ para $x > 0$.
