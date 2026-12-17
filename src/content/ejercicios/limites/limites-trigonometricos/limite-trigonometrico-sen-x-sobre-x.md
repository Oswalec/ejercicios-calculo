---
titulo: "Límite trigonométrico notable sen x / x"
tema: "limites"
seccion: "limites-trigonometricos"
dificultad: "intermedio"
metodo: "Límite fundamental sen u / u"
orden: 1
grafica:
  ubicacion: "solucion"
  x: [-3, 3]
  y: [-0.6, 2]
  curvas:
    - expr: "sen(5x)/(3x)"
      etiqueta: 'y = \dfrac{\operatorname{sen}(5x)}{3x}'
  puntos:
    - x: 0
      y: 1.6667
      etiqueta: '(0, 5/3)'
      abierto: true
  descripcion: "sen(5x)/(3x) no está definida en 0, pero sus valores se acercan a 5/3 (hueco en la gráfica)."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to 0} \frac{\operatorname{sen}(5x)}{3x}
$$

## Solución

1. **Sustitución directa**: $\frac{0}{0}$.
2. **Límite fundamental**:

   $$
   \lim_{u \to 0} \frac{\operatorname{sen} u}{u} = 1
   $$

   Sirve con cualquier argumento $u$ que tienda a $0$, siempre que el **mismo** $u$ aparezca dentro del seno y en el denominador.
3. **Ajustamos el denominador**: dentro del seno hay $5x$, así que necesitamos $5x$ abajo. Multiplicamos y dividimos por $5$:

   $$
   \frac{\operatorname{sen}(5x)}{3x} = \frac{5}{3} \cdot \frac{\operatorname{sen}(5x)}{5x}
   $$

4. **Aplicamos** con $u = 5x \to 0$:

   $$
   \lim_{x \to 0} \frac{\operatorname{sen}(5x)}{3x} = \frac{5}{3} \cdot 1 = \frac{5}{3}
   $$

**Resultado final:** $\displaystyle \lim_{x \to 0} \frac{\operatorname{sen}(5x)}{3x} = \frac{5}{3}$
