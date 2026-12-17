---
titulo: "Aplicación: el mismo lugar a la misma hora"
tema: "continuidad"
seccion: "continuidad-uniforme-aplicaciones"
dificultad: "intermedio"
metodo: "Teorema del valor intermedio aplicado a una diferencia"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [5.5, 12.5]
  y: [-0.2, 1.2]
  curvas:
    - expr: "(1 - cos(pi(x - 6)/6))/2"
      etiqueta: 's(t)\ \text{(subida)}'
      estilo: "principal"
      desde: 6
      hasta: 12
    - expr: "1 - (x - 6)/6"
      etiqueta: 'b(t)\ \text{(bajada)}'
      estilo: "secundaria"
      desde: 6
      hasta: 12
  puntos:
    - x: 9
      y: 0.5
      etiqueta: 'c'
  descripcion: "Ejemplo con L = 1: la distancia a la base al subir, s(t), va de 0 a L y al bajar, b(t), de L a 0. Como ambas son continuas, sus gráficas se cruzan en alguna hora c."
---

## Enunciado

Una excursionista sube un cerro por un sendero entre las 6:00 y las 12:00 de un día. Al día siguiente baja por el mismo sendero entre las 6:00 y las 12:00. Demuestra que hay un punto del sendero por el que pasa a la misma hora ambos días.

## Solución

1. **Modelo**: sea $L$ la longitud del sendero; $s(t)$ es la distancia a la base durante la subida y $b(t)$ durante la bajada, con $t \in [6, 12]$ horas. El movimiento es continuo, así que $s$ y $b$ son continuas.
2. **Datos**:

   | Hora | Subida $s(t)$ | Bajada $b(t)$ |
   | --- | --- | --- |
   | $6$ | $0$ | $L$ |
   | $12$ | $L$ | $0$ |

3. **Función diferencia**: $h(t) = s(t) - b(t)$, continua en $[6, 12]$, con

   $$
   h(6) = -L < 0, \qquad h(12) = L > 0
   $$

4. **Bolzano**: existe $c \in (6, 12)$ con $h(c) = 0$, es decir, $s(c) = b(c)$: a la hora $c$ está en el mismo punto ambos días.
5. **Intuición**: si dos personas recorrieran el sendero el mismo día, una subiendo y otra bajando, se cruzarían en algún momento.

**Resultado final:** Existe una hora $c \in (6, 12)$ en la que ocupa el mismo punto del sendero los dos días.
