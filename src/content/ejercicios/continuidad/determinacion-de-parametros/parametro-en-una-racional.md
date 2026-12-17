---
titulo: "Parámetro que hace removible una discontinuidad racional"
tema: "continuidad"
seccion: "determinacion-de-parametros"
dificultad: "intermedio"
metodo: "Condición de raíz común y factorización"
orden: 6
---

## Enunciado

Halla $a$ para que exista $\displaystyle \lim_{x \to 2} \frac{x^2 + ax - 6}{x - 2}$, y el valor que debe tomar $f(2)$ para que $f(x) = \dfrac{x^2 + ax - 6}{x - 2}$ se vuelva continua en $x = 2$.

## Solución

1. **Condición necesaria**: el denominador tiende a $0$. Si el numerador tendiera a un número distinto de $0$, el límite sería infinito. Para que sea finito, el numerador también debe tender a $0$:

   $$
   2^2 + 2a - 6 = 0 \implies a = 1
   $$

2. **Factorizamos** con $a = 1$:

   $$
   x^2 + x - 6 = (x - 2)(x + 3)
   $$

3. **Límite**:

   $$
   \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} = \lim_{x \to 2} (x + 3) = 5
   $$

4. **Valor para la continuidad**: se define $f(2) = 5$.

**Resultado final:** $a = 1$ y $f(2) = 5$
