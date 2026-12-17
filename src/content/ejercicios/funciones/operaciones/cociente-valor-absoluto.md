---
titulo: "Cociente de |x| entre x: la función signo"
tema: "funciones"
seccion: "operaciones"
dificultad: "intermedio"
metodo: "Definición del valor absoluto por partes"
orden: 6
---

## Enunciado

Sean $f(x) = |x|$ y $g(x) = x$. Halla $\left(\dfrac{f}{g}\right)(x)$, su dominio y su rango.

## Solución

1. **Cociente y dominio**:

   $$
   \left(\frac{f}{g}\right)(x) = \frac{|x|}{x}, \qquad x \neq 0
   $$

2. **Aplicamos la definición del valor absoluto** en cada caso:
   - Si $x > 0$: $|x| = x$, así que $\frac{|x|}{x} = \frac{x}{x} = 1$.
   - Si $x < 0$: $|x| = -x$, así que $\frac{|x|}{x} = \frac{-x}{x} = -1$.

3. **Conclusión**: el cociente solo toma los valores $1$ y $-1$ (es la función signo, sin el $0$).

**Resultado final:** $\left(\dfrac{f}{g}\right)(x) = \begin{cases} 1, & x > 0 \\ -1, & x < 0 \end{cases}$, con dominio $\mathbb{R} \setminus \{0\}$ y rango $\{-1, 1\}$.
