---
titulo: "Área entre dos curvas"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Integral de la diferencia de las curvas"
orden: 1
grafica:
  x: [-0.5, 1.5]
  y: [-0.5, 1.5]
  curvas:
    - expr: "x"
      etiqueta: 'y = x'
    - expr: "x^2"
      etiqueta: 'y = x^2'
  regiones:
    - arriba: "x"
      abajo: "x^2"
      desde: 0
      hasta: 1
  puntos:
    - x: 0
      y: 0
      etiqueta: '(0, 0)'
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "La recta y = x y la parábola y = x² se cortan en (0, 0) y (1, 1); la región sombreada entre ellas es la que se pide medir."
---

## Enunciado

Calcula el área de la región encerrada entre las curvas

$$
y = x \quad \text{e} \quad y = x^2
$$

## Solución

1. Hallamos los puntos de corte igualando: $x = x^2$, es decir, $x^2 - x = x(x - 1) = 0$, de donde $x = 0$ y $x = 1$.
2. Vemos qué curva está arriba en $(0, 1)$: por ejemplo en $x = \frac{1}{2}$, la recta $y = x$ vale $\frac{1}{2}$ y la parábola $y = x^2$ vale $\frac{1}{4}$. La recta está arriba.
3. El área es la integral de la curva de arriba menos la de abajo: $A = \int_{0}^{1} \left(x - x^2\right)\,dx$.
4. Integramos: $\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_{0}^{1} = \frac{1}{2} - \frac{1}{3} - 0$.
5. Operamos: $\frac{3}{6} - \frac{2}{6} = \frac{1}{6}$ unidades cuadradas.

**Resultado final:** $A = \dfrac{1}{6}$
