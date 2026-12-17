---
titulo: "Ecuación de la recta tangente"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "basico"
metodo: "Ecuación punto-pendiente con la derivada"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-2.5, 3]
  y: [-5, 5]
  curvas:
    - expr: "x^3 - 2x"
      etiqueta: 'f(x) = x^3 - 2x'
    - expr: "x - 2"
      etiqueta: 'y = x - 2'
  puntos:
    - x: 1
      y: -1
      etiqueta: '(1, −1)'
  descripcion: "La recta y = x − 2 toca a y = x³ − 2x en (1, −1) con la misma pendiente, 1."
---

## Enunciado

Halla la ecuación de la recta tangente a la gráfica de

$$
f(x) = x^3 - 2x
$$

en el punto de abscisa $x = 1$.

## Solución

1. Ecuación de la recta tangente en $x = a$ (forma punto-pendiente):

   $$
   y - f(a) = f'(a)(x - a)
   $$

   Necesitamos el punto $(a, f(a))$ y la pendiente $f'(a)$, con $a = 1$.
2. **Punto de tangencia**: $f(1) = 1^3 - 2(1) = -1$, es decir, $(1, -1)$.
3. **Pendiente**: $f'(x) = 3x^2 - 2$, así que $f'(1) = 3 - 2 = 1$.
4. Sustituimos:

   $$
   y - (-1) = 1 \cdot (x - 1) \implies y = x - 2
   $$

**Resultado final:** $y = x - 2$
