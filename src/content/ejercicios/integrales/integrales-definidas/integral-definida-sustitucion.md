---
titulo: "Integral definida con cambio de variable"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "avanzado"
metodo: "Cambio de variable con cambio de límites"
orden: 2
grafica:
  x: [-0.3, 1.5]
  y: [-0.1, 0.6]
  curvas:
    - expr: "x/(x^2 + 1)"
      etiqueta: 'y = \frac{x}{x^2 + 1}'
  regiones:
    - arriba: "x/(x^2 + 1)"
      desde: 0
      hasta: 1
  descripcion: "Área bajo y = x/(x² + 1) entre x = 0 y x = 1; vale (1/2) ln 2 ≈ 0.347."
---

## Enunciado

Calcula la siguiente integral definida:

$$
\int_{0}^{1} \frac{x}{x^2 + 1}\,dx
$$

## Solución

1. Idea: el numerador $x$ es, salvo la constante $2$, la derivada del denominador $x^2 + 1$.
2. Cambio de variable:

   $$
   u = x^2 + 1 \qquad du = 2x\,dx \implies x\,dx = \frac{du}{2}
   $$

3. Cambiamos también los límites, evaluando $u = x^2 + 1$:

   $$
   x = 0 \implies u = 1, \qquad x = 1 \implies u = 2
   $$

4. Sustituimos e integramos:

   $$
   \int_{0}^{1} \frac{x}{x^2 + 1}\,dx = \frac{1}{2}\int_{1}^{2} \frac{du}{u} = \frac{1}{2}\Big[\ln u\Big]_{1}^{2} = \frac{1}{2}\left(\ln 2 - \ln 1\right)
   $$

5. Como $\ln 1 = 0$, el resultado es $\frac{1}{2}\ln 2 \approx 0.3466$: el área sombreada en la gráfica.

**Resultado final:** $\displaystyle \int_{0}^{1} \frac{x}{x^2 + 1}\,dx = \frac{1}{2} \ln 2$
