---
titulo: "La sombra de una persona que se aleja de un poste"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "intermedio"
metodo: "Tasas relacionadas con triángulos semejantes"
orden: 3
grafica:
  x: [-1.5, 11]
  y: [-0.8, 7]
  ejes: false
  segmentos:
    - de: [-0.5, 0]
      a: [11, 0]
      estilo: "referencia"
    - de: [0, 0]
      a: [0, 6]
    - de: [7, 0]
      a: [7, 1.8]
    - de: [0, 6]
      a: [10, 0]
      estilo: "referencia"
    - de: [7, 0]
      a: [10, 0]
      estilo: "secundaria"
  textos:
    - x: -0.7
      y: 3
      texto: "6 m"
    - x: 7.8
      y: 0.9
      texto: "1.8 m"
    - x: 3.5
      y: -0.45
      texto: "x"
    - x: 8.5
      y: -0.45
      texto: "s"
  puntos:
    - x: 0
      y: 6
  descripcion: "Poste de 6 m y persona de 1.8 m a x m del poste; el rayo de luz que pasa por su cabeza marca el extremo de la sombra, de longitud s. Los triángulos semejantes dan 6/(x + s) = 1.8/s."
---

## Enunciado

Una persona de $1.8$ m de estatura se aleja a $1.2$ m/s de un poste de luz de $6$ m de altura. ¿Con qué rapidez crece su sombra? ¿Con qué rapidez se mueve el extremo de la sombra?

## Solución

1. **Datos**: $x$ es la distancia de la persona al poste y $s$ la longitud de su sombra. $\frac{dx}{dt} = 1.2$ m/s. **Se pide**: $\frac{ds}{dt}$ y la rapidez del extremo de la sombra.
2. **Ecuación** (triángulos semejantes: el poste con su sombra total y la persona con la suya):

   $$
   \frac{6}{x + s} = \frac{1.8}{s}
   $$

3. **Despejamos $s$**:

   $$
   6s = 1.8x + 1.8s \implies 4.2s = 1.8x \implies s = \frac{3}{7}x
   $$

4. **Derivamos respecto de $t$**:

   $$
   \frac{ds}{dt} = \frac{3}{7}\frac{dx}{dt} = \frac{3}{7}(1.2) = \frac{18}{35} \approx 0.514 \ \text{m/s}
   $$

   No depende de la posición de la persona.
5. **Extremo de la sombra**: está a $x + s$ del poste, así que se mueve a

   $$
   \frac{dx}{dt} + \frac{ds}{dt} = 1.2 + \frac{18}{35} = \frac{12}{7} \approx 1.714 \ \text{m/s}
   $$

**Resultado final:** La sombra crece a $\dfrac{18}{35} \approx 0.514$ m/s y su extremo se mueve a $\dfrac{12}{7} \approx 1.714$ m/s.
