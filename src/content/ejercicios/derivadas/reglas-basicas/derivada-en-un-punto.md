---
titulo: "Valor de la derivada en un punto"
tema: "derivadas"
seccion: "reglas-basicas"
dificultad: "basico"
metodo: "Reglas básicas y evaluación"
orden: 7
grafica:
  x: [-2.2, 2.2]
  y: [-2, 4]
  curvas:
    - expr: "x^4 - 3x^2 + 2"
      etiqueta: 'y = x^4 - 3x^2 + 2'
    - expr: "2x + 2"
      etiqueta: 'y = 2x + 2'
      estilo: "secundaria"
      desde: -2
      hasta: 0.5
  puntos:
    - x: -1
      y: 0
      etiqueta: '(−1, 0)'
  descripcion: "Gráfica de y = x⁴ − 3x² + 2 y su recta tangente en (−1, 0), de pendiente f′(−1) = 2: y = 2x + 2."
---

## Enunciado

Sea $f(x) = x^4 - 3x^2 + 2$. Calcula $f'(-1)$.

## Solución

1. Primero derivamos, con las reglas de la suma y de la potencia:

   $$
   f'(x) = 4x^3 - 6x
   $$

2. Después evaluamos en $x = -1$:

   $$
   f'(-1) = 4(-1)^3 - 6(-1) = -4 + 6 = 2
   $$

3. El orden importa: si evaluáramos primero, obtendríamos la constante $f(-1) = 0$, cuya derivada es $0$.
4. Interpretación: la recta tangente en $(-1, 0)$ tiene pendiente $2$ (ver gráfica).

**Resultado final:** $f'(-1) = 2$
