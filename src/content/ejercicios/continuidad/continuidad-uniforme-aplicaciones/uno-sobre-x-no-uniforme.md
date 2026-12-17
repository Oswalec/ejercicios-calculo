---
titulo: "1/x no es uniformemente continua en (0, 1)"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "avanzado"
metodo: "Negación de la definición con sucesiones"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-0.1, 1.2]
  y: [-1, 12]
  curvas:
    - expr: "1/x"
      etiqueta: 'f(x) = \dfrac{1}{x}'
      desde: 0.08
      hasta: 1
  puntos:
    - x: 0.1
      y: 10
    - x: 0.125
      y: 8
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
      abierto: true
  descripcion: "En (0, 1), 1/x se vuelve cada vez más empinada cerca de 0: puntos muy próximos en x tienen imágenes muy separadas, y ningún δ sirve para todo el intervalo."
---

## Enunciado

Demuestra que $f(x) = \dfrac{1}{x}$ no es uniformemente continua en $(0, 1)$, aunque sí es continua allí.

## Solución

1. **Continuidad**: $f$ es continua en $(0, 1)$ porque $x \neq 0$. Para refutar la continuidad uniforme buscamos puntos cercanos con imágenes alejadas.
2. **Pares de puntos**: $x_n = \frac{1}{n}$ e $y_n = \frac{1}{n + 1}$ ($n \ge 2$), ambos en $(0, 1)$:

   $$
   |x_n - y_n| = \frac{1}{n} - \frac{1}{n + 1} = \frac{1}{n(n + 1)} \to 0
   $$

3. **Sus imágenes**:

   $$
   |f(x_n) - f(y_n)| = |n - (n + 1)| = 1
   $$

4. **Conclusión** con $\varepsilon = 1$: ningún $\delta > 0$ sirve. Cerca de $0$ la gráfica se vuelve vertical.
5. **No contradice Heine-Cantor**: ese teorema exige un intervalo cerrado y acotado, y $(0, 1)$ no es cerrado.

**Resultado final:** $f(x) = \dfrac{1}{x}$ es continua pero no uniformemente continua en $(0, 1)$.
