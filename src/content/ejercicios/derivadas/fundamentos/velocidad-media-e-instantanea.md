---
titulo: "Velocidad media e instantánea"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Cociente de incrementos y límite"
orden: 2
grafica:
  x: [-0.3, 3.5]
  y: [-5, 50]
  curvas:
    - expr: "5x^2"
      etiqueta: 's(t) = 5t^2'
    - expr: "20x - 15"
      etiqueta: '\text{secante}'
      estilo: "referencia"
      desde: 0.6
      hasta: 3.4
    - expr: "20x - 20"
      etiqueta: '\text{tangente en } t = 2'
      estilo: "secundaria"
      desde: 1
      hasta: 3.4
  puntos:
    - x: 1
      y: 5
      etiqueta: 't = 1'
    - x: 3
      y: 45
      etiqueta: 't = 3'
    - x: 2
      y: 20
      etiqueta: 't = 2'
  descripcion: "Posición s(t) = 5t²: la secante entre t = 1 y t = 3 (pendiente 20, velocidad media) y la tangente en t = 2 (pendiente 20, velocidad instantánea) son paralelas."
---

## Enunciado

Un objeto recorre $s(t) = 5t^2$ metros en $t$ segundos. Calcula su velocidad media entre $t = 1$ y $t = 3$, y su velocidad instantánea en $t = 2$.

## Solución

1. **Velocidad media** en $[t_1, t_2]$: cociente de incrementos de la posición.

   $$
   v_m = \frac{s(3) - s(1)}{3 - 1} = \frac{45 - 5}{2} = 20 \ \text{m/s}
   $$

2. **Velocidad instantánea** en $t = 2$: límite de las velocidades medias en $[2, 2 + h]$ cuando $h \to 0$:

   $$
   v(2) = \lim_{h \to 0} \frac{s(2 + h) - s(2)}{h}
   $$

3. Calculamos $s(2 + h)$ y simplificamos el cociente ($h \neq 0$):

   $$
   s(2 + h) = 5\left(4 + 4h + h^2\right) = 20 + 20h + 5h^2 \implies \frac{s(2 + h) - s(2)}{h} = \frac{20h + 5h^2}{h} = 20 + 5h
   $$

4. Tomamos el límite: $v(2) = \lim_{h \to 0} (20 + 5h) = 20$ m/s.
5. Comprobación: $s'(t) = 10t$, así que $s'(2) = 20$. En la gráfica, la secante entre $t = 1$ y $t = 3$ y la tangente en $t = 2$ tienen la misma pendiente.

**Resultado final:** Velocidad media en $[1, 3]$: $20$ m/s; velocidad instantánea en $t = 2$: $20$ m/s.
