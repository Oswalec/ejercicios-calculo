---
titulo: "Aplicación: población a largo plazo"
tema: "limites"
seccion: "teoremas-aplicaciones"
dificultad: "basico"
metodo: "Límite al infinito de una función racional"
orden: 8
grafica:
  ubicacion: "solucion"
  x: [0, 60]
  y: [0, 1400]
  curvas:
    - expr: "1200x/(x + 3)"
      etiqueta: 'P(t) = \dfrac{1200\,t}{t + 3}'
      desde: 0
    - expr: "1200"
      etiqueta: 'P = 1200'
      estilo: "referencia"
  descripcion: "P(t) = 1200t/(t + 3) crece rápido al inicio y se acerca a la asíntota P = 1200 (punteada) a largo plazo."
---

## Enunciado

La población de una colonia de bacterias, en miles, después de $t$ horas es

$$
P(t) = \frac{1200\,t}{t + 3}, \qquad t \ge 0.
$$

¿Qué valor alcanza la población a largo plazo?

## Solución

1. **Interpretación**: «a largo plazo» significa calcular $\lim_{t \to \infty} P(t)$.
2. **Tipo**: $\frac{\infty}{\infty}$. Dividimos numerador y denominador entre $t$:

   $$
   P(t) = \frac{1200t}{t + 3} = \frac{1200}{1 + \frac{3}{t}}
   $$

3. **Pasamos al límite** ($\frac{3}{t} \to 0$):

   $$
   \lim_{t \to \infty} P(t) = \frac{1200}{1} = 1200
   $$

4. **Nunca se supera**: para $t \ge 0$, $\frac{t}{t + 3} < 1$, así que $P(t) < 1200$. La población crece acercándose a $1200$ mil (asíntota horizontal) sin alcanzarlo.

**Resultado final:** $\displaystyle \lim_{t \to \infty} P(t) = 1200$; la población se estabiliza en $1\,200\,000$ bacterias.
