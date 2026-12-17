---
titulo: "Integral definida de un valor absoluto"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "intermedio"
metodo: "Partición del intervalo según el signo"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [-0.5, 3.5]
  y: [-0.5, 2.5]
  curvas:
    - expr: "abs(x - 1)"
      etiqueta: 'y = |x - 1|'
  regiones:
    - arriba: "abs(x - 1)"
      desde: 0
      hasta: 3
  puntos:
    - x: 0
      y: 1
      etiqueta: '(0, 1)'
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
    - x: 3
      y: 2
      etiqueta: '(3, 2)'
  descripcion: "La región bajo y = |x − 1| en [0, 3] está formada por dos triángulos: uno de área 1/2 sobre [0, 1] y otro de área 2 sobre [1, 3]; en total, 5/2."
---

## Enunciado

Calcula $\displaystyle \int_{0}^{3} |x - 1|\,dx$.

## Solución

1. Quitamos el valor absoluto según el signo de $x - 1$:

   $$
   |x - 1| = \begin{cases} 1 - x, & x \le 1 \\ x - 1, & x \ge 1 \end{cases}
   $$

   La fórmula cambia en $x = 1$, así que partimos el intervalo ahí.
2. Aditividad:

   $$
   \int_{0}^{3} |x - 1|\,dx = \int_{0}^{1} (1 - x)\,dx + \int_{1}^{3} (x - 1)\,dx
   $$

3. Primera integral:

   $$
   \left[x - \frac{x^2}{2}\right]_{0}^{1} = 1 - \frac{1}{2} = \frac{1}{2}
   $$

4. Segunda integral:

   $$
   \left[\frac{x^2}{2} - x\right]_{1}^{3} = \left(\frac{9}{2} - 3\right) - \left(\frac{1}{2} - 1\right) = \frac{3}{2} + \frac{1}{2} = 2
   $$

5. Total: $\frac{1}{2} + 2 = \frac{5}{2}$.
6. Comprobación geométrica: son dos triángulos, uno de base $1$ y altura $1$ (área $\frac{1}{2}$) y otro de base $2$ y altura $2$ (área $2$).

**Resultado final:** $\displaystyle \int_{0}^{3} |x - 1|\,dx = \frac{5}{2}$
