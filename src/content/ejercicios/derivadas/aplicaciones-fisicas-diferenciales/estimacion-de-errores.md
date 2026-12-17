---
titulo: "Estimación del error en el volumen de una esfera"
tema: "derivadas"
seccion: "aplicaciones-fisicas-diferenciales"
dificultad: "intermedio"
metodo: "Propagación de errores con diferenciales"
orden: 7
---

## Enunciado

Se mide el radio de una esfera: $r = 10$ cm, con un error posible de $\pm 0.05$ cm. Estima el error máximo en el volumen calculado y el error relativo.

## Solución

1. Volumen de la esfera y su diferencial:

   $$
   V = \frac{4}{3}\pi r^3 \implies dV = 4\pi r^2\,dr
   $$

   El error en el radio, $dr$, produce un error aproximado $dV$ en el volumen.
2. **Error máximo**, con $r = 10$ y $|dr| = 0.05$:

   $$
   |dV| = 4\pi(100)(0.05) = 20\pi \approx 62.8 \ \text{cm}^3
   $$

3. Volumen calculado: $V = \frac{4}{3}\pi(1000) = \frac{4000\pi}{3} \approx 4188.8$ cm³.
4. **Error relativo**:

   $$
   \frac{dV}{V} = \frac{4\pi r^2\,dr}{\frac{4}{3}\pi r^3} = 3\frac{dr}{r} = 3 \cdot \frac{0.05}{10} = 0.015 = 1.5\%
   $$

5. El error relativo del radio ($0.5\%$) se triplica en el volumen, por el exponente $3$.

**Resultado final:** Error máximo $\approx 20\pi \approx 62.8$ cm³; error relativo $\approx 1.5\%$.
