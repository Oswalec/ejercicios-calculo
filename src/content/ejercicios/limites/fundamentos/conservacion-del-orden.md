---
titulo: "Teorema de conservación del orden"
tema: "limites"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Teorema de conservación del orden"
orden: 6
---

## Enunciado

Sea $f$ una función tal que $f(x) \le x^2 + 1$ para todo $x$ en un intervalo abierto que contiene a $1$ (salvo quizá en $x = 1$). Si $\displaystyle \lim_{x \to 1} f(x) = L$ existe, demuestra que $L \le 2$.

## Solución

1. **Teorema de conservación del orden**: si $f(x) \le g(x)$ para todo $x \neq a$ cerca de $a$, y existen los límites, entonces

   $$
   \lim_{x \to a} f(x) \le \lim_{x \to a} g(x)
   $$

2. **Elegimos** $g(x) = x^2 + 1$ y $a = 1$. La hipótesis $f(x) \le g(x)$ se cumple cerca de $1$.
3. **Límite de $g$** (polinomio, sustitución directa):

   $$
   \lim_{x \to 1} \left(x^2 + 1\right) = 1 + 1 = 2
   $$

4. **Aplicamos el teorema**: como $\lim_{x \to 1} f(x) = L$ existe,

   $$
   L = \lim_{x \to 1} f(x) \le \lim_{x \to 1} g(x) = 2
   $$

5. **Observación**: el teorema conserva desigualdades **no estrictas**. Aunque fuera $f(x) < g(x)$, solo se podría concluir $L \le 2$, no $L < 2$.

**Resultado final:** $L \le 2$.
