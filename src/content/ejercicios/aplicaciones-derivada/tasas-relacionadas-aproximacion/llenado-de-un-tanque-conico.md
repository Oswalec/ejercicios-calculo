---
titulo: "Llenado de un tanque cónico"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "intermedio"
metodo: "Tasas relacionadas con volumen y semejanza"
orden: 4
grafica:
  x: [-4, 4]
  y: [-0.3, 4.7]
  ejes: false
  regiones:
    - arriba: "3"
      abajo: "2abs(x)"
      desde: -1.5
      hasta: 1.5
      estilo: "secundaria"
  segmentos:
    - de: [-2, 4]
      a: [0, 0]
    - de: [0, 0]
      a: [2, 4]
    - de: [-2, 4]
      a: [2, 4]
      estilo: "referencia"
    - de: [0, 0]
      a: [0, 4]
      estilo: "referencia"
    - de: [-1.5, 3]
      a: [1.5, 3]
      estilo: "secundaria"
  textos:
    - x: 1
      y: 4.3
      texto: "2 m"
    - x: 2.7
      y: 2
      texto: "4 m"
    - x: 0.25
      y: 1.5
      texto: "h"
    - x: 0.75
      y: 3.3
      texto: "r"
  descripcion: "Corte del tanque: cono invertido de radio 2 m y altura 4 m. El agua (sombreada) llega a la altura h y su superficie tiene radio r; por semejanza, r/h = 2/4."
---

## Enunciado

Un tanque tiene forma de cono invertido, con radio superior de $2$ m y altura de $4$ m. Se le echa agua a $2$ m³/min. ¿Con qué rapidez sube el nivel cuando el agua tiene $3$ m de profundidad?

## Solución

1. **Datos**: $\frac{dV}{dt} = 2$ m³/min y $h = 3$ m. **Se pide**: $\frac{dh}{dt}$.
2. **Ecuación**: volumen del agua, $V = \frac{1}{3}\pi r^2h$, con $r$ y $h$ el radio y la altura de la superficie del agua.
3. **Eliminamos $r$** por semejanza con el cono completo (radio $2$, altura $4$):

   $$
   \frac{r}{h} = \frac{2}{4} \implies r = \frac{h}{2} \implies V = \frac{1}{3}\pi\frac{h^2}{4}h = \frac{\pi h^3}{12}
   $$

4. **Derivamos respecto de $t$**:

   $$
   \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}
   $$

5. **Sustituimos** y despejamos:

   $$
   2 = \frac{9\pi}{4}\frac{dh}{dt} \implies \frac{dh}{dt} = \frac{8}{9\pi} \approx 0.283 \ \text{m/min}
   $$

**Resultado final:** El nivel sube a $\dfrac{8}{9\pi} \approx 0.283$ m/min.
