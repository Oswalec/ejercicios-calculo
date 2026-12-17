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

1. Puntos de corte, igualando las curvas:

   $$
   x = x^2 \iff x^2 - x = 0 \iff x(x - 1) = 0 \implies x = 0,\ x = 1
   $$

2. Curva superior en $(0, 1)$: en $x = \frac{1}{2}$, la recta vale $\frac{1}{2}$ y la parábola $\frac{1}{4}$. La recta está arriba.
3. Área como integral de «superior menos inferior»:

   $$
   A = \int_{0}^{1} \left(x - x^2\right) dx
   $$

4. Integramos y evaluamos:

   $$
   A = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_{0}^{1} = \frac{1}{2} - \frac{1}{3} = \frac{3}{6} - \frac{2}{6} = \frac{1}{6}
   $$

**Resultado final:** $A = \dfrac{1}{6}$
