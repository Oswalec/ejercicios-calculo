---
titulo: "Error en la altura de un edificio medida con un ángulo"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "avanzado"
metodo: "Diferenciales con funciones trigonométricas"
orden: 8
---

## Enunciado

Para medir la altura de un edificio, un observador se coloca a $50$ m de su base y mide un ángulo de elevación de $60^\circ$, con un error posible de $\pm 1^\circ$. Estima el error en la altura calculada y su error porcentual.

## Solución

1. **Modelo**: la altura es $h = 50\tan\theta$. Con $\theta = 60^\circ$, $h = 50\sqrt{3} \approx 86.60$ m.
2. **Propagación del error con diferenciales**: si $y = f(x)$ y $x$ se mide con error $dx$, el error en $y$ es aproximadamente

   $$
   dy = f'(x)\,dx
   $$

   Aquí $dh = 50\sec^2\theta\,d\theta$.
3. **El error del ángulo en radianes** (la derivada de $\tan\theta$ vale solo con radianes):

   $$
   d\theta = 1^\circ = \frac{\pi}{180}\ \text{rad}
   $$

4. **Sustituimos**, con $\sec 60^\circ = 2$:

   $$
   dh = 50(2)^2\,\frac{\pi}{180} = \frac{10\pi}{9} \approx 3.49\ \text{m}
   $$

5. **Error porcentual**:

   $$
   \frac{dh}{h} = \frac{3.49}{86.60} \approx 0.0403 = 4.03\%
   $$

   Un grado de error en el ángulo produce un error de casi $3.5$ m en la altura.

**Resultado final:** Error en la altura $\approx \pm 3.49$ m, aproximadamente $4.03\%$.
