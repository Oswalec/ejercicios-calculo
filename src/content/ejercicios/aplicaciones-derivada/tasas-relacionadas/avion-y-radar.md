---
titulo: "Un avión que se aleja de un radar"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas"
dificultad: "intermedio"
metodo: "Tasas relacionadas con el teorema de Pitágoras"
orden: 8
---

## Enunciado

Un avión vuela horizontalmente a $6$ km de altura y a $800$ km/h, alejándose de una estación de radar situada en el suelo. ¿Con qué rapidez aumenta la distancia entre el avión y el radar cuando esa distancia es $10$ km?

## Solución

1. **Variables**: $x$ es la distancia horizontal entre el radar y el punto del suelo bajo el avión, y $s$ la distancia avión-radar. La altura es constante, $6$ km. Dato: $\frac{dx}{dt} = 800$ km/h.
2. **Relación** (triángulo rectángulo):

   $$
   s^2 = x^2 + 36
   $$

3. **Derivamos** respecto del tiempo y simplificamos el $2$:

   $$
   s\,\frac{ds}{dt} = x\,\frac{dx}{dt}
   $$

4. **Valores en el instante pedido**: con $s = 10$, $x = \sqrt{100 - 36} = 8$ km.
5. **Despejamos**:

   $$
   \frac{ds}{dt} = \frac{x}{s}\,\frac{dx}{dt} = \frac{8}{10}(800) = 640\ \text{km/h}
   $$

   Es menor que $800$ km/h, porque solo una parte de la velocidad apunta en la dirección radar-avión.

**Resultado final:** La distancia aumenta a $640$ km/h.
