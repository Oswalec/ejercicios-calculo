---
titulo: "Volumen de revolución por capas cilíndricas"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "intermedio"
metodo: "Método de capas: V = 2π∫x f(x) dx"
orden: 8
grafica:
  x: [-1.25, 1.25]
  y: [-0.1, 0.4]
  curvas:
    - expr: "x - x^2"
      etiqueta: 'y = x - x^2'
      desde: 0
      hasta: 1
    - expr: "-x - x^2"
      estilo: "referencia"
      desde: -1
      hasta: 0
  regiones:
    - arriba: "x - x^2"
      desde: 0
      hasta: 1
    - arriba: "-x - x^2"
      desde: -1
      hasta: 0
      estilo: "secundaria"
  descripcion: "La región bajo y = x − x² en [0, 1] gira alrededor del eje y; su reflejo a la izquierda muestra el perfil del sólido. Una franja vertical a distancia x del eje genera una capa cilíndrica de radio x y altura x − x²."
---

## Enunciado

La región bajo $y = x - x^2$ y sobre el eje $x$ gira alrededor del eje $y$. Calcula el volumen.

## Solución

1. La región va de $x = 0$ a $x = 1$, donde $x - x^2 = x(1 - x) \ge 0$.
2. Al girar alrededor del eje $y$, cada franja vertical a distancia $x$ del eje genera una capa cilíndrica de radio $x$, altura $x - x^2$ y grosor $dx$. Su volumen es $2\pi \cdot \text{radio} \cdot \text{altura} \cdot dx$.
3. Método de capas:

   $$
   V = 2\pi\int_{0}^{1} x\left(x - x^2\right) dx = 2\pi\int_{0}^{1} \left(x^2 - x^3\right) dx
   $$

4. Calculamos:

   $$
   V = 2\pi\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_{0}^{1} = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) = 2\pi \cdot \frac{1}{12} = \frac{\pi}{6}
   $$

5. Con discos habría que despejar $x$ en función de $y$ (dos ramas); las capas evitan ese paso.

**Resultado final:** $V = \dfrac{\pi}{6}$ unidades cúbicas.
