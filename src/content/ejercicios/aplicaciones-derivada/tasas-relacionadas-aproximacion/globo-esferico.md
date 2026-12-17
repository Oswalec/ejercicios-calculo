---
titulo: "Inflado de un globo esférico"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "basico"
metodo: "Tasas relacionadas con el volumen de la esfera"
orden: 5
---

## Enunciado

Se infla un globo esférico de modo que su volumen aumenta $100$ cm³/s. ¿Con qué rapidez crece el radio cuando mide $5$ cm?

## Solución

1. **Datos**: $\frac{dV}{dt} = 100$ cm³/s y $r = 5$ cm. **Se pide**: $\frac{dr}{dt}$.
2. **Ecuación**: $V = \frac{4}{3}\pi r^3$.
3. **Derivamos respecto de $t$**:

   $$
   \frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}
   $$

4. **Sustituimos** y despejamos:

   $$
   100 = 4\pi(25)\frac{dr}{dt} = 100\pi\frac{dr}{dt} \implies \frac{dr}{dt} = \frac{1}{\pi} \approx 0.318 \ \text{cm/s}
   $$

5. Interpretación: aunque el volumen crece a ritmo constante, el radio crece cada vez más despacio, porque $\frac{dr}{dt} = \frac{100}{4\pi r^2}$ disminuye con $r$.

**Resultado final:** El radio crece a $\dfrac{1}{\pi} \approx 0.318$ cm/s.
