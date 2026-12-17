---
titulo: "Mostrar que una cuadrática no es inyectiva"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "basico"
metodo: "Contraejemplo"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [-2, 4]
  y: [-2, 6]
  curvas:
    - expr: "x^2 - 2x"
      etiqueta: 'f(x) = x^2 - 2x'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 2
      y: 0
      etiqueta: '(2, 0)'
  descripcion: "La recta y = 0 corta a la parábola y = x² − 2x en dos puntos, (0, 0) y (2, 0): dos entradas con la misma imagen."
---

## Enunciado

Demuestra que $f\colon \mathbb{R} \to \mathbb{R}$, $f(x) = x^2 - 2x$, no es inyectiva.

## Solución

1. **Estrategia**: para probar que una función **no** es inyectiva basta un contraejemplo: dos valores distintos con la misma imagen.
2. **Buscamos** dos valores con imagen $0$ (los ceros):

   $$
   x^2 - 2x = x(x - 2) = 0 \implies x = 0 \ \text{o} \ x = 2
   $$

3. **Contraejemplo**:

   $$
   f(0) = 0 = f(2), \qquad 0 \neq 2
   $$

4. **Interpretación geométrica**: la parábola es simétrica respecto de su eje $x = 1$, y la recta horizontal $y = 0$ la corta dos veces (ver gráfica).

**Resultado final:** $f$ no es inyectiva, porque $f(0) = f(2) = 0$.
