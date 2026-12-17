---
titulo: "Capas cilíndricas alrededor del eje y"
tema: "integrales"
seccion: "volumenes"
dificultad: "basico"
metodo: "Método de capas cilíndricas"
orden: 6
grafica:
  x: [-5, 5]
  y: [-1, 5]
  curvas:
    - expr: "4x - x^2"
      etiqueta: 'y = 4x - x^2'
      desde: 0
      hasta: 4
    - expr: "-4x - x^2"
      estilo: "referencia"
      desde: -4
      hasta: 0
  regiones:
    - arriba: "4x - x^2"
      desde: 0
      hasta: 4
    - arriba: "-4x - x^2"
      desde: -4
      hasta: 0
      estilo: "secundaria"
  descripcion: "La región bajo y = 4x − x² en [0, 4] gira alrededor del eje y; su reflejo (punteado) muestra el perfil del sólido. Cada franja vertical a distancia x del eje genera una capa cilíndrica."
---

## Enunciado

La región bajo $y = 4x - x^2$ y sobre el eje $x$ gira alrededor del eje $y$. Calcula el volumen del sólido.

## Solución

1. La parábola corta al eje $x$ en $x = 0$ y $x = 4$, y es no negativa entre ellos.
2. Con discos habría que despejar $x$ en función de $y$ (dos ramas). Con capas cilíndricas, una franja vertical a distancia $x$ del eje genera una capa de radio $x$, altura $4x - x^2$ y grosor $dx$.
3. Método de capas:

   $$
   V = 2\pi\int_{0}^{4} x\left(4x - x^2\right) dx = 2\pi\int_{0}^{4} \left(4x^2 - x^3\right) dx
   $$

4. Calculamos: $V = 2\pi\left[\frac{4x^3}{3} - \frac{x^4}{4}\right]_{0}^{4} = 2\pi\left(\frac{256}{3} - 64\right) = 2\pi \cdot \frac{64}{3} = \frac{128\pi}{3}$.

**Resultado final:** $V = \dfrac{128\pi}{3}$ unidades cúbicas.
