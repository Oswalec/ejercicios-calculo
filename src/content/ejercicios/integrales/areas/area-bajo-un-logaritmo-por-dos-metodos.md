---
titulo: "Área bajo un logaritmo por dos métodos"
tema: "integrales"
seccion: "areas"
dificultad: "avanzado"
metodo: "Integración por partes e integración respecto de y"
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
  descripcion: "Región bajo y = ln x, sobre el eje x, entre x = 1 y x = e; en x = e la curva alcanza la altura 1."
---

## Enunciado

Calcula el área de la región limitada por $y = \ln x$, el eje $x$ y la recta $x = e$, primero integrando respecto de $x$ y luego respecto de $y$.

## Solución

1. La curva corta al eje $x$ en $x = 1$ y $\ln x \ge 0$ en $[1, e]$.
2. **Respecto de $x$.** $A = \int_{1}^{e} \ln x\,dx$. Por partes, con $u = \ln x$ y $dv = dx$: $du = \frac{dx}{x}$, $v = x$:

   $$
   \int \ln x\,dx = x\ln x - \int x \cdot \frac{1}{x}\,dx = x\ln x - x
   $$

3. Evaluamos: $A = \left[x\ln x - x\right]_{1}^{e} = (e - e) - (0 - 1) = 1$.
4. **Respecto de $y$.** Despejamos $x = e^{y}$; $y$ va de $0$ a $1$. En cada altura, la franja horizontal va de la curva $x = e^{y}$ (izquierda) a la recta $x = e$ (derecha):

   $$
   A = \int_{0}^{1} \left(e - e^{y}\right) dy = \left[ey - e^{y}\right]_{0}^{1} = (e - e) - (0 - 1) = 1
   $$

5. Los dos métodos coinciden.

**Resultado final:** $A = 1$ unidad cuadrada.
