---
titulo: "Discontinuidades de la función tangente"
tema: "continuidad"
seccion: "tipos-de-discontinuidad"
dificultad: "intermedio"
metodo: "Ceros del coseno y límites laterales"
orden: 10
grafica:
  ubicacion: "solucion"
  x: [-4.8, 4.8]
  y: [-5, 5]
  curvas:
    - expr: "tan(x)"
      etiqueta: 'f(x) = \tan x'
  descripcion: "Ramas de la tangente separadas por asíntotas verticales en x = ±π/2 y x = ±3π/2, aproximadamente ±1.57 y ±4.71."
---

## Enunciado

¿Dónde es discontinua $f(x) = \tan x$ y de qué tipo son sus discontinuidades?

## Solución

1. **Dónde es continua**: $\tan x = \frac{\operatorname{sen} x}{\cos x}$ es cociente de funciones continuas, así que es continua donde $\cos x \neq 0$.
2. **Candidatos**:

   $$
   \cos x = 0 \iff x = \frac{\pi}{2} + k\pi, \qquad k \in \mathbb{Z}
   $$

3. **Laterales en $x = \frac{\pi}{2}$**: $\operatorname{sen} x \to 1$, y

   | Lado | $\cos x$ | $\tan x$ |
   | --- | --- | --- |
   | izquierda | $\to 0^+$ | $\to +\infty$ |
   | derecha | $\to 0^-$ | $\to -\infty$ |

4. **Tipo**: **infinita**. Como la tangente tiene período $\pi$, ocurre lo mismo en cada $\frac{\pi}{2} + k\pi$: todas son asíntotas verticales.

**Resultado final:** Discontinuidades infinitas en $x = \dfrac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$; en el resto es continua.
