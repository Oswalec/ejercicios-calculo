---
titulo: "Inversa de una función exponencial"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "intermedio"
metodo: "Despeje con logaritmos"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-2.5, 4]
  y: [-1.6, 2.45]
  curvas:
    - expr: "e^(2x) - 1"
      etiqueta: 'f(x) = e^{2x} - 1'
    - expr: "0.5ln(x + 1)"
      etiqueta: 'f^{-1}(x) = \tfrac{1}{2}\ln(x + 1)'
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
  descripcion: "f(x) = e^(2x) − 1 y su inversa (1/2) ln(x + 1) son simétricas respecto de la recta y = x (punteada)."
---

## Enunciado

Halla la inversa de $f(x) = e^{2x} - 1$ e indica su dominio.

## Solución

1. **Inyectividad y rango**: $f$ es creciente (inyectiva). Como $e^{2x} > 0$ toma todos los positivos, $e^{2x} - 1$ toma todos los valores mayores que $-1$: $\operatorname{Ran} f = (-1, \infty)$.
2. **Aislamos la exponencial**:

   $$
   y = e^{2x} - 1 \implies e^{2x} = y + 1, \qquad y + 1 > 0
   $$

3. **Aplicamos logaritmo natural**, que deshace la exponencial:

   $$
   2x = \ln(y + 1) \implies x = \frac{1}{2}\ln(y + 1)
   $$

4. **Intercambiamos** variables: $f^{-1}(x) = \frac{1}{2}\ln(x + 1)$, con dominio $(-1, \infty)$, que es el rango de $f$.
5. **Comprobación**: $f\left(f^{-1}(x)\right) = e^{\ln(x + 1)} - 1 = x + 1 - 1 = x$.

**Resultado final:** $f^{-1}(x) = \dfrac{1}{2}\ln(x + 1)$, con dominio $(-1, \infty)$.
