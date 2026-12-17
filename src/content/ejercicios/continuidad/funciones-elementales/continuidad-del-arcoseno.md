---
titulo: "Continuidad de una función arcoseno compuesta"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "intermedio"
metodo: "Continuidad de la composición con una trigonométrica inversa"
orden: 6
---

## Enunciado

Determina dónde es continua $f(x) = \operatorname{arcsen}(2x - 1)$ y calcula $\displaystyle \lim_{x \to 1/2} f(x)$.

## Solución

1. **Piezas**: $\operatorname{arcsen} u$ es continuo en $[-1, 1]$ y $u = 2x - 1$ es continuo en $\mathbb{R}$. La composición es continua donde

   $$
   -1 \le 2x - 1 \le 1
   $$

2. **Resolvemos**, sumando $1$ y dividiendo entre $2$:

   $$
   0 \le 2x \le 2 \implies 0 \le x \le 1
   $$

   En los extremos la continuidad es lateral.
3. **Límite por continuidad**: como $\frac{1}{2} \in [0, 1]$, el límite es el valor:

   $$
   \lim_{x \to 1/2} f(x) = \operatorname{arcsen}\left(2 \cdot \frac{1}{2} - 1\right) = \operatorname{arcsen} 0 = 0
   $$

**Resultado final:** $f$ es continua en $[0, 1]$ y $\displaystyle \lim_{x \to 1/2} f(x) = 0$.
