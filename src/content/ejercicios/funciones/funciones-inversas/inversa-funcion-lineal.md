---
titulo: "Inversa de una función lineal"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "basico"
metodo: "Intercambio de variables y despeje"
orden: 1
---

## Enunciado

Halla la inversa de $f(x) = 3x - 5$ y verifícala.

## Solución

1. **Método** para hallar la inversa: (1) comprobar que $f$ es inyectiva; (2) escribir $y = f(x)$ y despejar $x$; (3) intercambiar los nombres de las variables.
2. **Inyectividad**: si $3a - 5 = 3b - 5$, entonces $3a = 3b$ y $a = b$.
3. **Despejamos** $x$:

   $$
   y = 3x - 5 \implies 3x = y + 5 \implies x = \frac{y + 5}{3}
   $$

4. **Intercambiamos** variables: $f^{-1}(x) = \frac{x + 5}{3}$.
5. **Verificación** por composición, en los dos sentidos:

   $$
   f\left(f^{-1}(x)\right) = 3 \cdot \frac{x + 5}{3} - 5 = x, \qquad f^{-1}(f(x)) = \frac{(3x - 5) + 5}{3} = x
   $$

**Resultado final:** $f^{-1}(x) = \dfrac{x + 5}{3}$
