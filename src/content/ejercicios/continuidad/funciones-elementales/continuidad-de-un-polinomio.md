---
titulo: "Un polinomio es continuo en todo punto"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "basico"
metodo: "Propiedades algebraicas de los límites"
orden: 1
---

## Enunciado

Demuestra que $p(x) = 3x^3 - x + 2$ es continua en $x = 2$ usando las propiedades de los límites, y explica por qué lo es en todo $\mathbb{R}$.

## Solución

1. **Límites básicos**: para cualquier $a$ y cualquier constante $c$,

   $$
   \lim_{x \to a} x = a, \qquad \lim_{x \to a} c = c
   $$

2. **Propiedades** de potencia, múltiplo constante y suma:

   $$
   \lim_{x \to 2} \left(3x^3 - x + 2\right) = 3(2)^3 - 2 + 2 = 24
   $$

3. **Valor**: $p(2) = 24$. El límite coincide con el valor, así que $p$ es continua en $2$.
4. **En todo $\mathbb{R}$**: el mismo razonamiento vale en cualquier $a$, $\lim_{x \to a} p(x) = p(a)$. Todo polinomio es continuo en $\mathbb{R}$.

**Resultado final:** $\displaystyle \lim_{x \to 2} p(x) = 24 = p(2)$; $p$ es continua en todo $\mathbb{R}$.
