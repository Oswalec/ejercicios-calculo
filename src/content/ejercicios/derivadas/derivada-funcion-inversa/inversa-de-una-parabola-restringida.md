---
titulo: "Inversa de una parábola restringida y sus tangentes"
tema: "derivadas"
seccion: "derivada-funcion-inversa"
dificultad: "basico"
metodo: "Teorema de la función inversa y simetría respecto de y = x"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-0.5, 6.5]
  y: [-0.5, 6.5]
  curvas:
    - expr: "x^2 + 1"
      etiqueta: 'y = f(x)'
      desde: 0
      hasta: 2.34
    - expr: "sqrt(x - 1)"
      etiqueta: 'y = f^{-1}(x)'
      desde: 1
      hasta: 6.5
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
    - expr: "5 + 4(x - 2)"
      estilo: "referencia"
      desde: 1.4
      hasta: 2.35
    - expr: "2 + (x - 5)/4"
      estilo: "referencia"
      desde: 2.5
      hasta: 6.5
  puntos:
    - x: 2
      y: 5
      etiqueta: '(2, 5)'
    - x: 5
      y: 2
      etiqueta: '(5, 2)'
  descripcion: "La gráfica de f(x) = x² + 1 (x ≥ 0) y la de su inversa √(x − 1) son simétricas respecto de y = x. La tangente a f en (2, 5) tiene pendiente 4 y la tangente a la inversa en (5, 2) tiene pendiente 1/4."
---

## Enunciado

Sea $f(x) = x^2 + 1$ con $x \ge 0$. Calcula $\left(f^{-1}\right)'(5)$ y compara las rectas tangentes a $f$ y a $f^{-1}$ en los puntos correspondientes.

## Solución

1. **Inyectividad**: con $x \ge 0$, $f'(x) = 2x \ge 0$ y $f$ es creciente, así que tiene inversa.
2. **Teorema de la función inversa**: si $f$ es derivable e inyectiva, $f(a) = b$ y $f'(a) \neq 0$, entonces

   $$
   \left(f^{-1}\right)'(b) = \frac{1}{f'(a)}
   $$
3. **Buscamos $a$**: $a^2 + 1 = 5$ con $a \ge 0$, así que $a = 2$.
4. **Derivada**: $f'(2) = 4$, así que

   $$
   \left(f^{-1}\right)'(5) = \frac{1}{4}
   $$

5. **Puntos y pendientes correspondientes**:

   | Gráfica | Punto | Pendiente de la tangente |
   | --- | --- | --- |
   | $f$ | $(2, 5)$ | $4$ |
   | $f^{-1}$ | $(5, 2)$ | $\frac{1}{4}$ |

   Al reflejar en $y = x$ se intercambian las coordenadas y la pendiente se invierte.
6. **Comprobación**: $f^{-1}(x) = \sqrt{x - 1}$, con derivada $\frac{1}{2\sqrt{x - 1}}$; en $x = 5$ vale $\frac{1}{2 \cdot 2} = \frac{1}{4}$.

**Resultado final:** $\left(f^{-1}\right)'(5) = \dfrac{1}{4}$
