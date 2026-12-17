---
titulo: "Derivada de la inversa de x + ln x"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "intermedio"
metodo: "Teorema de la función inversa"
orden: 7
---

## Enunciado

Sea $f(x) = x + \ln x$, para $x > 0$. Calcula $\left(f^{-1}\right)'(e + 1)$.

## Solución

1. **Inyectividad**: $f'(x) = 1 + \frac{1}{x} > 0$ para $x > 0$, así que $f$ es creciente y tiene inversa.
2. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
3. **Buscamos $a$** con $f(a) = e + 1$: en $a = e$, $f(e) = e + \ln e = e + 1$. Entonces $f^{-1}(e + 1) = e$.
4. **Derivada en $a$**:

   $$
   f'(e) = 1 + \frac{1}{e} = \frac{e + 1}{e}
   $$

5. **Resultado**: el recíproco es

   $$
   \left(f^{-1}\right)'(e + 1) = \frac{e}{e + 1} \approx 0.731
   $$

**Resultado final:** $\left(f^{-1}\right)'(e + 1) = \dfrac{e}{e + 1}$
