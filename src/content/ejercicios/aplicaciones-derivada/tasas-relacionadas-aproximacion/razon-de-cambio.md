---
titulo: "Razón de cambio relacionada: área de un círculo"
tema: "aplicaciones-derivada"
seccion: "tasas-relacionadas-aproximacion"
dificultad: "avanzado"
metodo: "Tasas relacionadas con la regla de la cadena"
orden: 1
---

## Enunciado

El radio de un círculo crece a razón de $2\,\text{cm/s}$. ¿A qué razón crece el área cuando el radio mide $r = 5\,\text{cm}$?

## Solución

1. **Datos**: $\frac{dr}{dt} = 2$ cm/s y $r = 5$ cm. **Se pide**: $\frac{dA}{dt}$ en ese instante.
2. **Ecuación** que relaciona las variables: $A = \pi r^2$, donde $r$ y $A$ dependen de $t$.
3. **Derivamos respecto de $t$** con la regla de la cadena:

   $$
   \frac{dA}{dt} = 2\pi r\frac{dr}{dt}
   $$

4. **Sustituimos** el instante pedido:

   $$
   \frac{dA}{dt} = 2\pi(5)(2) = 20\pi
   $$

5. Unidades: $\text{cm} \cdot \text{cm/s} = \text{cm}^2/\text{s}$. El área crece a $20\pi \approx 62.83$ cm²/s.

**Resultado final:** $\dfrac{dA}{dt} = 20\pi\,\text{cm}^2/\text{s}$
