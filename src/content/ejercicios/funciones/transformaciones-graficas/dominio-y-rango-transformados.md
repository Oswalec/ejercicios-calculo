---
titulo: "Dominio y rango después de transformar"
tema: "funciones"
seccion: "transformaciones-graficas"
dificultad: "intermedio"
metodo: "Efecto de cada transformación sobre x y sobre y"
orden: 8
---

## Enunciado

Una función $f$ tiene dominio $[0, 4]$ y rango $[-1, 3]$. Halla el dominio y el rango de

$$
g(x) = 2f(x - 1) + 1
$$

## Solución

1. **Dominio** (lo que pasa **dentro** de $f$): $g(x)$ existe cuando el argumento está en el dominio de $f$:

   $$
   0 \le x - 1 \le 4 \implies 1 \le x \le 5
   $$

   La traslación de $1$ a la derecha mueve el dominio.
2. **Rango** (lo que pasa **fuera** de $f$): cuando $x$ recorre $[1, 5]$, $f(x - 1)$ recorre todo el rango de $f$:

   $$
   -1 \le f(x - 1) \le 3
   $$

3. **Multiplicamos por $2$**:

   $$
   -2 \le 2f(x - 1) \le 6
   $$

4. **Sumamos $1$**:

   $$
   -1 \le 2f(x - 1) + 1 \le 7
   $$

**Resultado final:** $\operatorname{Dom} g = [1, 5]$ y $\operatorname{Ran} g = [-1, 7]$
