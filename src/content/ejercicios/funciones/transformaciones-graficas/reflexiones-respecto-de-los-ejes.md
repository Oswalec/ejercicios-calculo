---
titulo: "Reflexiones respecto de los ejes"
tema: "funciones"
seccion: "transformaciones-graficas"
dificultad: "basico"
metodo: "Reflexión −f(x) y f(−x)"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [-6, 6]
  y: [-3, 3]
  curvas:
    - expr: "sqrt(x)"
      etiqueta: 'f(x) = \sqrt{x}'
      estilo: "referencia"
    - expr: "-sqrt(x)"
      etiqueta: 'g(x) = -\sqrt{x}'
    - expr: "sqrt(-x)"
      etiqueta: 'h(x) = \sqrt{-x}'
      estilo: "secundaria"
  descripcion: "f está en el primer cuadrante; g es su reflejo respecto del eje x (cuarto cuadrante) y h su reflejo respecto del eje y (segundo cuadrante)."
---

## Enunciado

Sea $f(x) = \sqrt{x}$. Describe las gráficas de $g(x) = -\sqrt{x}$ y $h(x) = \sqrt{-x}$, con sus dominios y rangos.

## Solución

1. **$g(x) = -f(x)$**: el signo menos está **fuera**, cambia el signo de la salida. Cada punto $(x, y)$ pasa a $(x, -y)$: reflexión respecto del **eje $x$**.
2. **$h(x) = f(-x)$**: el signo menos está **dentro**, cambia el signo de la entrada. Cada punto $(x, y)$ pasa a $(-x, y)$: reflexión respecto del **eje $y$**.
3. **Dominios**: $g$ tiene el mismo que $f$; en $h$ la raíz exige $-x \ge 0$, es decir, $x \le 0$.
4. **Resumen**:

   | Función | Reflexión | Dominio | Rango |
   | --- | --- | --- | --- |
   | $f(x) = \sqrt{x}$ | — | $[0, \infty)$ | $[0, \infty)$ |
   | $g(x) = -\sqrt{x}$ | eje $x$ | $[0, \infty)$ | $(-\infty, 0]$ |
   | $h(x) = \sqrt{-x}$ | eje $y$ | $(-\infty, 0]$ | $[0, \infty)$ |

5. Regla práctica: la reflexión en el eje $x$ cambia el rango; la reflexión en el eje $y$ cambia el dominio.

**Resultado final:** $g$ refleja $f$ en el eje $x$ (dominio $[0, \infty)$, rango $(-\infty, 0]$); $h$ la refleja en el eje $y$ (dominio $(-\infty, 0]$, rango $[0, \infty)$).
