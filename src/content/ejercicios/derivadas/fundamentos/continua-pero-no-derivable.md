---
titulo: "Continua pero no derivable: la raíz cúbica en el origen"
tema: "derivadas"
seccion: "fundamentos"
dificultad: "intermedio"
metodo: "Relación entre continuidad y derivabilidad"
orden: 6
grafica:
  ubicacion: "solucion"
  x: [-8, 8]
  y: [-2.5, 2.5]
  curvas:
    - expr: "cbrt(x)"
      etiqueta: 'f(x) = \sqrt[3]{x}'
  puntos:
    - { x: 0, y: 0, etiqueta: "(0, 0)" }
  descripcion: "La gráfica de la raíz cúbica es continua y tiene una tangente vertical en el origen."
---

## Enunciado

Demuestra que $f(x) = \sqrt[3]{x}$ es continua en $x = 0$ pero no es derivable allí.

## Solución

1. **Continuidad**: la raíz cúbica está definida y es continua en todo $\mathbb{R}$, y

   $$
   \lim_{x \to 0} \sqrt[3]{x} = 0 = f(0)
   $$

2. **Derivabilidad**, por definición:

   $$
   \frac{f(h) - f(0)}{h} = \frac{h^{1/3}}{h} = h^{-2/3} = \frac{1}{\sqrt[3]{h^2}}, \qquad h \neq 0
   $$

3. Límite: $\sqrt[3]{h^2} > 0$ y tiende a $0$, así que

   $$
   \lim_{h \to 0} \frac{1}{\sqrt[3]{h^2}} = +\infty
   $$

   El límite no es finito: $f'(0)$ no existe.
4. Geométricamente, la tangente en el origen es **vertical** (pendiente infinita).
5. Conclusión: derivable implica continua, pero continua **no** implica derivable.

**Resultado final:** $\sqrt[3]{x}$ es continua en $0$ pero no derivable (tangente vertical).
