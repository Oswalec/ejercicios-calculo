---
titulo: "Derivabilidad de x|x| en el origen"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Definición de derivada por límite"
orden: 5
grafica:
  ubicacion: "solucion"
  x: [-2, 2]
  y: [-2, 2]
  curvas:
    - expr: "x abs(x)"
      etiqueta: 'f(x) = x|x|'
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
  descripcion: "x|x| es −x² a la izquierda de 0 y x² a la derecha: la gráfica pasa por el origen de forma suave, con tangente horizontal."
---

## Enunciado

¿Es derivable $f(x) = x|x|$ en $x = 0$? Si lo es, calcula $f'(0)$.

## Solución

1. Usamos la definición en $x = 0$, con $f(0) = 0$:

   $$
   f'(0) = \lim_{h \to 0} \frac{f(h) - f(0)}{h} = \lim_{h \to 0} \frac{h|h|}{h}
   $$

2. Simplificamos para $h \neq 0$: $\frac{h|h|}{h} = |h|$.
3. Tomamos el límite: $\lim_{h \to 0} |h| = 0$. El límite existe (no hace falta separar en laterales, porque $|h| \to 0$ por ambos lados).
4. Conclusión: $f$ es derivable en $0$ y $f'(0) = 0$.
5. Interpretación: $f(x) = x^2$ para $x \ge 0$ y $f(x) = -x^2$ para $x < 0$; ambas ramas tienen pendiente $0$ en el origen. A diferencia de $|x|$, multiplicar por $x$ «suaviza» el pico.

**Resultado final:** $f$ es derivable en $0$ y $f'(0) = 0$.
