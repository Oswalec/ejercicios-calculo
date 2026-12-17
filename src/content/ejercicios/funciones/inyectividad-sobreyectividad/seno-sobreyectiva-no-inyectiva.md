---
titulo: "El seno: sobreyectivo pero no inyectivo"
tema: "funciones"
seccion: "inyectividad-sobreyectividad"
dificultad: "intermedio"
metodo: "Contraejemplo y análisis del rango"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-2, 4]
  y: [-1.5, 1.5]
  curvas:
    - expr: "sen(x)"
      etiqueta: '\operatorname{sen} x \text{ en } [0, \pi]'
      estilo: "principal"
      desde: 0
      hasta: 3.141593
    - expr: "sen(x)"
      etiqueta: '\operatorname{sen} x \text{ en } [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]'
      estilo: "secundaria"
      desde: -1.570796
      hasta: 1.570796
    - expr: "0.5"
      estilo: "referencia"
  puntos:
    - x: 0.5236
      y: 0.5
      etiqueta: 'π/6'
    - x: 2.618
      y: 0.5
      etiqueta: '5π/6'
  descripcion: "En [0, π] (verde) el seno toma cada valor entre 0 y 1, pero dos veces: por ejemplo, 1/2 en π/6 y 5π/6. En [−π/2, π/2] (ámbar) recorre [−1, 1] una sola vez."
---

## Enunciado

Sea $f\colon [0, \pi] \to [0, 1]$, $f(x) = \operatorname{sen} x$. ¿Es inyectiva? ¿Es sobreyectiva? ¿Qué restricción del dominio la haría biyectiva sobre $[-1, 1]$?

## Solución

1. **Inyectividad en $[0, \pi]$**: buscamos un contraejemplo. El seno es simétrico respecto de $\frac{\pi}{2}$:

   $$
   \operatorname{sen}\frac{\pi}{6} = \operatorname{sen}\frac{5\pi}{6} = \frac{1}{2}, \qquad \frac{\pi}{6} \neq \frac{5\pi}{6}
   $$

   No es inyectiva.
2. **Sobreyectividad sobre $[0, 1]$**: en $\left[0, \frac{\pi}{2}\right]$ el seno crece continuamente de $0$ a $1$, así que toma todos los valores de $[0, 1]$. Es sobreyectiva.
3. **Restricción biyectiva**: en $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ el seno es creciente (inyectivo) y va de $-1$ a $1$ (sobreyectivo sobre $[-1, 1]$).
4. **Conclusión**: $\operatorname{sen}\colon \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$ es biyectiva. Es la restricción con la que se define $\operatorname{arcsen}$.

**Resultado final:** En $[0, \pi] \to [0, 1]$ es sobreyectiva pero no inyectiva; restringida a $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right] \to [-1, 1]$ es biyectiva.
