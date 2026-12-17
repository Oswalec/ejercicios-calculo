---
titulo: "Un cubo de hielo que se derrite"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas"
dificultad: "basico"
metodo: "Tasas relacionadas con volumen y área de un cubo"
orden: 4
---

## Enunciado

El volumen de un cubo de hielo disminuye a razón de $6$ cm³/s mientras conserva su forma. ¿Con qué rapidez disminuye la arista cuando mide $2$ cm? ¿Y el área de su superficie?

## Solución

1. **Variables**: $x$ es la arista (cm), $V = x^3$ el volumen y $S = 6x^2$ el área de la superficie. Dato: $\frac{dV}{dt} = -6$ cm³/s (negativo porque disminuye).
2. **Derivamos el volumen respecto del tiempo**:

   $$
   \frac{dV}{dt} = 3x^2\,\frac{dx}{dt}
   $$

3. **Sustituimos** $x = 2$:

   $$
   -6 = 3(2)^2\,\frac{dx}{dt} = 12\,\frac{dx}{dt} \implies \frac{dx}{dt} = -\frac{1}{2}\ \text{cm/s}
   $$

4. **Derivamos el área**:

   $$
   \frac{dS}{dt} = 12x\,\frac{dx}{dt} = 12(2)\left(-\frac{1}{2}\right) = -12\ \text{cm}^2\text{/s}
   $$

5. **Interpretación**: los signos negativos indican que ambas magnitudes disminuyen.

**Resultado final:** La arista disminuye a $0.5$ cm/s y el área a $12$ cm²/s.
