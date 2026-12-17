---
titulo: "Integral definida por partes"
tema: "integrales"
seccion: "por-partes"
dificultad: "basico"
metodo: "Integración por partes con evaluación en los límites"
orden: 9
grafica:
  x: [-0.5, 3.5]
  y: [-0.5, 1.5]
  curvas:
    - expr: "ln(x)"
      etiqueta: 'y = \ln x'
      desde: 0.2
  regiones:
    - arriba: "ln(x)"
      desde: 1
      hasta: 2.718282
  segmentos:
    - de: [2.718282, 0]
      a: [2.718282, 1]
      estilo: "referencia"
  puntos:
    - x: 1
      y: 0
      etiqueta: '(1, 0)'
    - x: 2.7183
      y: 1
      etiqueta: '(e, 1)'
  descripcion: "Región bajo y = ln x entre x = 1 y x = e; su área es la integral, igual a 1."
---

## Enunciado

Calcula $\displaystyle \int_{1}^{e} \ln x\,dx$.

## Solución

1. Integración por partes en una integral definida:

   $$
   \int_a^b u\,dv = \Big[uv\Big]_a^b - \int_a^b v\,du
   $$

2. Elegimos $u = \ln x$ y $dv = dx$:

   $$
   \begin{aligned}
   u &= \ln x & dv &= dx \\
   du &= \frac{dx}{x} & v &= x
   \end{aligned}
   $$

3. Aplicamos la fórmula:

   $$
   \int_{1}^{e} \ln x\,dx = \Big[x\ln x\Big]_{1}^{e} - \int_{1}^{e} x \cdot \frac{1}{x}\,dx = \Big[x\ln x\Big]_{1}^{e} - \Big[x\Big]_{1}^{e}
   $$

4. Evaluamos, usando $\ln e = 1$ y $\ln 1 = 0$:

   $$
   (e \cdot 1 - 1 \cdot 0) - (e - 1) = e - e + 1 = 1
   $$

5. Como $\ln x \ge 0$ en $[1, e]$, el resultado es el área bajo la curva (ver gráfica).

**Resultado final:** $\displaystyle \int_{1}^{e} \ln x\,dx = 1$
