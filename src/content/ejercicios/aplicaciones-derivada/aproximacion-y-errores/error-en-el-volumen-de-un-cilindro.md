---
titulo: "Error en el volumen de un cilindro"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "intermedio"
metodo: "Diferenciales y error relativo"
orden: 6
---

## Enunciado

Un cilindro tiene altura exacta $10$ cm y su radio se mide como $5$ cm, con un error posible de $\pm 0.05$ cm. Estima el error máximo en el volumen y su error porcentual.

## Solución

1. **Propagación del error con diferenciales**: si $y = f(x)$ y $x$ se mide con error $dx$, el error en $y$ es aproximadamente

   $$
   dy = f'(x)\,dx
   $$
2. **Volumen** con altura fija $h = 10$: $V = \pi r^2 h = 10\pi r^2$, así que $dV = 20\pi r\,dr$.
3. **Sustituimos** $r = 5$, $dr = 0.05$:

   $$
   dV = 20\pi(5)(0.05) = 5\pi \approx 15.71\ \text{cm}^3
   $$

4. **Error relativo**: $V = 10\pi(25) = 250\pi$, así que

   $$
   \frac{dV}{V} = \frac{5\pi}{250\pi} = 0.02 = 2\%
   $$

5. **Comprobación** con la regla de los exponentes: el error relativo del radio es $1\%$ y $V$ depende de $r^2$, así que el del volumen es $2 \cdot 1\% = 2\%$.

**Resultado final:** Error máximo $\approx \pm 5\pi \approx \pm 15.71$ cm³, es decir, $2\%$.
