---
titulo: "Rectas tangentes trazadas desde un punto exterior"
tema: "derivadas"
seccion: "aplicaciones-geometricas"
dificultad: "avanzado"
metodo: "Punto de tangencia genérico y condición de paso por el punto"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-3, 5]
  y: [-5, 12]
  curvas:
    - expr: "x^2"
      etiqueta: 'y = x^2'
    - expr: "6x - 9"
      etiqueta: 'y = 6x - 9'
      estilo: "secundaria"
    - expr: "-2x - 1"
      etiqueta: 'y = -2x - 1'
      estilo: "secundaria"
  puntos:
    - { x: 1, y: -3, etiqueta: "(1, −3)" }
    - { x: 3, y: 9, etiqueta: "(3, 9)" }
    - { x: -1, y: 1, etiqueta: "(−1, 1)" }
  descripcion: "Desde el punto (1, -3), situado debajo de la parábola, salen dos rectas tangentes que la tocan en (3, 9) y en (-1, 1)."
---

## Enunciado

Halla las rectas tangentes a la parábola $y = x^2$ que pasan por el punto $(1, -3)$, que no está sobre la parábola.

## Solución

1. El punto $(1, -3)$ no está en la parábola, así que no es el punto de tangencia. Llamamos $(a, a^2)$ al punto de tangencia (desconocido).
2. Tangente en ese punto, con pendiente $f'(a) = 2a$:

   $$
   y - a^2 = 2a(x - a)
   $$

3. Exigimos que pase por $(1, -3)$:

   $$
   -3 - a^2 = 2a(1 - a) = 2a - 2a^2 \implies a^2 - 2a - 3 = 0 \implies (a - 3)(a + 1) = 0
   $$

4. Hay dos soluciones, $a = 3$ y $a = -1$; cada una da una tangente:

   $$
   \begin{aligned}
   a = 3 &: \quad y - 9 = 6(x - 3) \implies y = 6x - 9 \\
   a = -1 &: \quad y - 1 = -2(x + 1) \implies y = -2x - 1
   \end{aligned}
   $$

5. Comprobación: en $x = 1$, ambas dan $y = -3$.

**Resultado final:** $y = 6x - 9$ (tangente en $(3, 9)$) e $y = -2x - 1$ (tangente en $(-1, 1)$).
