---
titulo: "Posición a partir de la aceleración"
tema: "integrales"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Integración sucesiva con condiciones iniciales"
orden: 8
---

## Enunciado

Una partícula tiene aceleración $a(t) = 6t$ m/s², velocidad inicial $v(0) = 2$ m/s y posición inicial $s(0) = 1$ m. Halla $v(t)$ y $s(t)$.

## Solución

1. Relaciones: $v'(t) = a(t)$ y $s'(t) = v(t)$. Para pasar de la aceleración a la posición integramos dos veces.
2. Velocidad:

   $$
   v(t) = \int 6t\,dt = 3t^2 + C_1
   $$

   Con $v(0) = 2$: $C_1 = 2$, así que $v(t) = 3t^2 + 2$.
3. Posición:

   $$
   s(t) = \int \left(3t^2 + 2\right) dt = t^3 + 2t + C_2
   $$

   Con $s(0) = 1$: $C_2 = 1$.
4. Ejemplo: en $t = 2$ s, $v(2) = 3(4) + 2 = 14$ m/s y $s(2) = 8 + 4 + 1 = 13$ m.
5. Comprobación: $s'(t) = 3t^2 + 2 = v(t)$ y $v'(t) = 6t = a(t)$.

**Resultado final:** $v(t) = 3t^2 + 2$ y $s(t) = t^3 + 2t + 1$
