---
titulo: "Integral definida con cambio de límites"
tema: "integrales"
seccion: "sustitucion"
dificultad: "intermedio"
metodo: "Sustitución u = sen x con cambio de límites"
orden: 9
grafica:
  x: [-0.3, 2]
  y: [-0.3, 2]
  curvas:
    - expr: "cos(x) e^(sen(x))"
      etiqueta: 'y = \cos x\,e^{\operatorname{sen} x}'
  regiones:
    - arriba: "cos(x) e^(sen(x))"
      desde: 0
      hasta: 1.570796
  descripcion: "Área bajo la curva y = cos x · e^(sen x) entre x = 0 y x = π/2; vale e − 1 ≈ 1.718."
---

## Enunciado

Calcula $\displaystyle \int_{0}^{\pi/2} \cos x\,e^{\operatorname{sen} x}\,dx$.

## Solución

1. Idea: $\cos x$ es la derivada del exponente $\operatorname{sen} x$.
2. Cambio de variable:

   $$
   u = \operatorname{sen} x \qquad du = \cos x\,dx
   $$

3. En una integral definida también cambiamos los límites, evaluando $u = \operatorname{sen} x$:

   $$
   x = 0 \implies u = 0, \qquad x = \frac{\pi}{2} \implies u = 1
   $$

4. Sustituimos e integramos:

   $$
   \int_{0}^{\pi/2} e^{\operatorname{sen} x}\cos x\,dx = \int_{0}^{1} e^{u}\,du = \left[e^{u}\right]_{0}^{1} = e - 1
   $$

5. Como cambiamos los límites, no hace falta volver a la variable $x$.
6. Geométricamente, $e - 1 \approx 1.718$ es el área bajo la curva en $\left[0, \frac{\pi}{2}\right]$, donde el integrando es positivo.

**Resultado final:** $\displaystyle \int_{0}^{\pi/2} \cos x\,e^{\operatorname{sen} x}\,dx = e - 1$
