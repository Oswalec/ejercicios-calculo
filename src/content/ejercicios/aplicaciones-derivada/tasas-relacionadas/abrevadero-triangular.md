---
titulo: "Llenado de un abrevadero de sección triangular"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas"
dificultad: "avanzado"
metodo: "Tasas relacionadas con semejanza de triángulos"
orden: 10
---

## Enunciado

Un abrevadero mide $6$ m de largo y su sección transversal es un triángulo isósceles invertido de $1$ m de ancho arriba y $0.5$ m de profundidad. Se llena a razón de $0.3$ m³/min. ¿Con qué rapidez sube el nivel del agua cuando su profundidad es $0.2$ m?

## Solución

1. **Variables**: $h$ es la profundidad del agua y $w$ el ancho de su superficie. Dato: $\frac{dV}{dt} = 0.3$ m³/min.
2. **Semejanza de triángulos**: el triángulo de agua es semejante a la sección completa:

   $$
   \frac{w}{h} = \frac{1}{0.5} \implies w = 2h
   $$

3. **Volumen** (área del triángulo por el largo), en función solo de $h$:

   $$
   V = \frac{1}{2}\,w\,h \cdot 6 = \frac{1}{2}(2h)(h)(6) = 6h^2
   $$

4. **Derivamos**:

   $$
   \frac{dV}{dt} = 12h\,\frac{dh}{dt}
   $$

5. **Sustituimos** $h = 0.2$:

   $$
   0.3 = 12(0.2)\,\frac{dh}{dt} = 2.4\,\frac{dh}{dt} \implies \frac{dh}{dt} = 0.125\ \text{m/min}
   $$

**Resultado final:** El nivel sube a $0.125$ m/min ($12.5$ cm/min).
