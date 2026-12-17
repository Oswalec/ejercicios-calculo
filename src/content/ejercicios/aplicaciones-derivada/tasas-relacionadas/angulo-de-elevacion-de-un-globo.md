---
titulo: "Ángulo de elevación de un globo que sube"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas"
dificultad: "avanzado"
metodo: "Tasas relacionadas con funciones trigonométricas"
orden: 9
---

## Enunciado

Un globo sube verticalmente a $3$ m/s. Un observador está en el suelo a $40$ m del punto de despegue. ¿Con qué rapidez cambia el ángulo de elevación con que el observador ve el globo cuando este está a $30$ m de altura?

## Solución

1. **Variables**: $h$ es la altura del globo y $\theta$ el ángulo de elevación. Dato: $\frac{dh}{dt} = 3$ m/s.
2. **Relación** (cateto opuesto entre cateto adyacente):

   $$
   \tan\theta = \frac{h}{40}
   $$

3. **Derivamos** respecto del tiempo:

   $$
   \sec^2\theta\,\frac{d\theta}{dt} = \frac{1}{40}\,\frac{dh}{dt}
   $$

4. **Valores en el instante pedido**: con $h = 30$, la hipotenusa mide $\sqrt{40^2 + 30^2} = 50$, así que $\sec\theta = \frac{50}{40}$ y $\sec^2\theta = \frac{25}{16}$.
5. **Despejamos**:

   $$
   \frac{d\theta}{dt} = \frac{3}{40} \cdot \frac{16}{25} = \frac{48}{1000} = 0.048\ \text{rad/s}
   $$

   Equivale a unos $2.75^\circ$ por segundo.

**Resultado final:** El ángulo aumenta a $0.048$ rad/s.
