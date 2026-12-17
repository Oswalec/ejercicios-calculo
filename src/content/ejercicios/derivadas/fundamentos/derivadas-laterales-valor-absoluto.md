---
titulo: "Derivadas laterales de |x| en el origen"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Derivadas laterales por definición"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-2, 2]
  y: [-0.5, 2]
  curvas:
    - expr: "abs(x)"
      etiqueta: 'f(x) = |x|'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
  descripcion: "|x| tiene un pico en el origen: la pendiente es −1 a la izquierda y 1 a la derecha."
---

## Enunciado

Calcula las derivadas laterales de $f(x) = |x|$ en $x = 0$. ¿Es derivable allí?

## Solución

1. En $x = 0$ cambia la fórmula de $|x|$, así que calculamos las derivadas laterales por definición, con $f(0) = 0$:

   $$
   f'_\pm(0) = \lim_{h \to 0^\pm} \frac{|h| - 0}{h}
   $$

2. **Por la derecha** ($h > 0$, $|h| = h$):

   $$
   f'_+(0) = \lim_{h \to 0^+} \frac{h}{h} = 1
   $$

3. **Por la izquierda** ($h < 0$, $|h| = -h$):

   $$
   f'_-(0) = \lim_{h \to 0^-} \frac{-h}{h} = -1
   $$

4. Criterio: $f$ es derivable en un punto si y solo si las dos derivadas laterales existen y son iguales. Aquí $1 \neq -1$, así que $|x|$ no es derivable en $0$.
5. Geométricamente, la gráfica tiene un «pico» en el origen: no hay una única recta tangente.

**Resultado final:** $f'_-(0) = -1$ y $f'_+(0) = 1$; $|x|$ no es derivable en $x = 0$.
