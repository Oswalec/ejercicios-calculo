---
titulo: "Capas cilíndricas con una exponencial"
tema: "integrales"
seccion: "volumenes"
dificultad: "intermedio"
metodo: "Método de capas y sustitución"
orden: 7
grafica:
  x: [-1.5, 1.5]
  y: [-0.2, 1.2]
  curvas:
    - expr: "e^(-x^2)"
      etiqueta: 'y = e^{-x^{2}}'
      desde: 0
      hasta: 1.5
    - expr: "e^(-x^2)"
      estilo: "referencia"
      desde: -1.5
      hasta: 0
  regiones:
    - arriba: "e^(-x^2)"
      desde: 0
      hasta: 1
  segmentos:
    - de: [1, 0]
      a: [1, 0.367879]
      estilo: "referencia"
  descripcion: "La región bajo y = e^(−x²) en [0, 1] gira alrededor del eje y; con discos no se podría integrar, pero con capas aparece el factor x que permite una sustitución."
---

## Enunciado

La región limitada por $y = e^{-x^2}$, el eje $x$, el eje $y$ y la recta $x = 1$ gira alrededor del eje $y$. Calcula el volumen del sólido.

## Solución

1. Usamos capas cilíndricas: radio $x$, altura $e^{-x^2}$, con $0 \le x \le 1$.

   $$
   V = 2\pi\int_{0}^{1} x\,e^{-x^2}\,dx
   $$

2. Sustitución: $u = -x^2$, $du = -2x\,dx$, es decir, $x\,dx = -\frac{du}{2}$. Límites: $x = 0 \to u = 0$ y $x = 1 \to u = -1$.
3. Entonces $V = 2\pi\int_{0}^{-1} e^{u}\left(-\frac{1}{2}\right) du = \pi\int_{-1}^{0} e^{u}\,du = \pi\left(1 - e^{-1}\right)$.
4. Con discos habría que integrar $\int e^{-x^2}\,dx$, que no tiene primitiva elemental; las capas lo evitan.

**Resultado final:** $V = \pi\left(1 - \dfrac{1}{e}\right) \approx 1.986$ unidades cúbicas.
