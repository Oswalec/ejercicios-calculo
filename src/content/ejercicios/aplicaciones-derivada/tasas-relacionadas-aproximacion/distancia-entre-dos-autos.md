---
titulo: "Rapidez con que se separan dos autos"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "intermedio"
metodo: "Tasas relacionadas con el teorema de Pitágoras"
orden: 10
grafica:
  x: [-20, 200]
  y: [-12, 125]
  ejes: false
  segmentos:
    - de: [0, 0]
      a: [160, 0]
    - de: [0, 0]
      a: [0, 120]
    - de: [0, 120]
      a: [160, 0]
      estilo: "secundaria"
    - de: [0, 8]
      a: [8, 8]
      estilo: "referencia"
    - de: [8, 8]
      a: [8, 0]
      estilo: "referencia"
  textos:
    - x: 80
      y: -7
      texto: "x (este)"
    - x: -10
      y: 60
      texto: "y"
    - x: 90
      y: 68
      texto: "D"
  puntos:
    - x: 0
      y: 0
  descripcion: "Los autos parten del mismo punto: uno recorre y km hacia el norte y otro x km hacia el este; la distancia D entre ellos es la hipotenusa, D² = x² + y²."
---

## Enunciado

Dos autos parten del mismo punto: uno hacia el norte a $60$ km/h y otro hacia el este a $80$ km/h. ¿Con qué rapidez aumenta la distancia entre ellos a las $2$ horas?

## Solución

1. **Datos**: $y$ y $x$ son las distancias recorridas hacia el norte y hacia el este. $\frac{dy}{dt} = 60$ km/h y $\frac{dx}{dt} = 80$ km/h. **Se pide**: $\frac{dD}{dt}$ a las $2$ h.
2. **Ecuación** (las direcciones son perpendiculares, Pitágoras):

   $$
   D^2 = x^2 + y^2
   $$

3. **Derivamos respecto de $t$**:

   $$
   2D\frac{dD}{dt} = 2x\frac{dx}{dt} + 2y\frac{dy}{dt} \implies \frac{dD}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{D}
   $$

4. **Instante pedido** ($t = 2$ h): $x = 160$ km, $y = 120$ km y $D = \sqrt{160^2 + 120^2} = 200$ km.
5. **Sustituimos**:

   $$
   \frac{dD}{dt} = \frac{160 \cdot 80 + 120 \cdot 60}{200} = \frac{12\,800 + 7200}{200} = 100 \ \text{km/h}
   $$

**Resultado final:** La distancia aumenta a $100$ km/h.
