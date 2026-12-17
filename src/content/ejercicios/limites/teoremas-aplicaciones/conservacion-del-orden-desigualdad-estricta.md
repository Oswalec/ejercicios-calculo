---
titulo: "Conservación del orden: lo que no se conserva"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "intermedio"
metodo: "Teorema de conservación del orden y contraejemplo"
orden: 4
---

## Enunciado

Sea $f$ tal que $f(x) > 0$ para todo $x \neq 2$ en un intervalo abierto que contiene a $2$, y supongamos que $\displaystyle \lim_{x \to 2} f(x) = L$ existe.

a) Demuestra que $L \ge 0$.

b) Muestra con un ejemplo que no se puede asegurar $L > 0$.

## Solución

1. **Teorema de conservación del orden**: si $g(x) \le f(x)$ cerca de $a$ (salvo quizá en $a$) y ambos límites existen, entonces

   $$
   \lim_{x \to a} g(x) \le \lim_{x \to a} f(x)
   $$

2. **a)** Tomamos $g(x) = 0$. Como $f(x) > 0$ cerca de $2$, en particular $0 \le f(x)$, y el teorema da

   $$
   0 = \lim_{x \to 2} 0 \le \lim_{x \to 2} f(x) = L
   $$

3. **b)** Buscamos una función positiva cerca de $2$ cuyo límite sea $0$. Tomamos $f(x) = (x - 2)^2$: para $x \neq 2$, $f(x) > 0$.
4. Su límite es

   $$
   \lim_{x \to 2} (x - 2)^2 = 0
   $$

   que no es mayor que $0$.
5. **Conclusión**: el paso al límite conserva las desigualdades no estrictas; $f(x) > 0$ solo garantiza $L \ge 0$.

**Resultado final:** a) $L \ge 0$. b) $f(x) = (x - 2)^2$ es positiva para $x \neq 2$ y su límite en $2$ es $0$.
