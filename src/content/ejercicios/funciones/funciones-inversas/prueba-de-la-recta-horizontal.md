---
titulo: "Prueba de la recta horizontal y restricción del dominio"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "basico"
metodo: "Prueba de la recta horizontal"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-1, 6]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2,\ x \ge 0'
      estilo: "principal"
      desde: 0
      hasta: 3
    - expr: "x^2"
      etiqueta: 'y = x^2,\ x < 0'
      estilo: "secundaria"
      desde: -3
      hasta: 0
    - expr: "4"
      etiqueta: 'y = 4'
      estilo: "referencia"
  puntos:
    - x: -2
      y: 4
      etiqueta: '(−2, 4)'
    - x: 2
      y: 4
      etiqueta: '(2, 4)'
  descripcion: "La recta horizontal y = 4 corta a y = x² en dos puntos, (−2, 4) y (2, 4): en ℝ no es inyectiva. La rama x ≥ 0 (verde) sí pasa la prueba."
---

## Enunciado

¿Tiene inversa $f(x) = x^2$ con dominio $\mathbb{R}$? Si no, restringe su dominio para que la tenga y halla la inversa.

## Solución

1. **Prueba de la recta horizontal**: $f$ tiene inversa si y solo si es inyectiva, es decir, si toda recta horizontal corta su gráfica a lo sumo una vez.
2. **En $\mathbb{R}$ falla**: la recta $y = 4$ corta la parábola en dos puntos:

   $$
   f(-2) = 4 = f(2), \qquad -2 \neq 2
   $$

   No es inyectiva, así que no tiene inversa.
3. **Restringimos** a $[0, \infty)$, donde $x^2$ es creciente y por lo tanto inyectiva.
4. **Despejamos** con $x \ge 0$:

   $$
   y = x^2 \implies x = \sqrt{y}
   $$

   (la raíz negativa se descarta porque $x \ge 0$). La inversa es $f^{-1}(x) = \sqrt{x}$, con dominio $[0, \infty)$.

**Resultado final:** En $\mathbb{R}$ no tiene inversa; restringida a $[0, \infty)$, su inversa es $f^{-1}(x) = \sqrt{x}$.
