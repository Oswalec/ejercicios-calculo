---
titulo: "Derivada de ln|x|"
tema: "derivadas"
seccion: "exponenciales-logaritmicas"
dificultad: "intermedio"
metodo: "Análisis por casos y regla de la cadena"
orden: 6
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\ln|x| = \dfrac{1}{x}$ para todo $x \neq 0$.

## Solución

1. Quitamos el valor absoluto separando en dos casos según el signo de $x$.
2. **Caso $x > 0$**: $|x| = x$, así que

   $$
   \frac{d}{dx}\ln|x| = \frac{d}{dx}\ln x = \frac{1}{x}
   $$

3. **Caso $x < 0$**: $|x| = -x > 0$, así que $\ln|x| = \ln(-x)$. Por la cadena, con $u = -x$ y $u' = -1$:

   $$
   \frac{d}{dx}\ln(-x) = \frac{-1}{-x} = \frac{1}{x}
   $$

4. En ambos casos la derivada es $\frac{1}{x}$.
5. Consecuencia: $\ln|x|$ es una antiderivada de $\frac{1}{x}$ en todo su dominio, por eso $\int \frac{dx}{x} = \ln|x| + C$.

**Resultado final:** $\dfrac{d}{dx}\ln|x| = \dfrac{1}{x}$ para todo $x \neq 0$.
