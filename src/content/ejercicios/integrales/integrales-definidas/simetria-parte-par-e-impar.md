---
titulo: "Separar la parte par y la parte impar del integrando"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "intermedio"
metodo: "Propiedades de simetría para funciones pares e impares"
orden: 10
grafica:
  x: [-2, 2]
  y: [-2.6, 2.6]
  curvas:
    - expr: "x^2 sen(x)"
      etiqueta: 'y = x^2\operatorname{sen} x'
    - expr: "cos(x)"
      etiqueta: 'y = \cos x'
      estilo: "secundaria"
  regiones:
    - arriba: "x^2 sen(x)"
      desde: -1.570796
      hasta: 0
      estilo: "secundaria"
    - arriba: "x^2 sen(x)"
      desde: 0
      hasta: 1.570796
  descripcion: "La parte impar y = x² sen x encierra áreas iguales a ambos lados del origen, una bajo el eje y otra sobre él, que se cancelan; la parte par y = cos x aporta el valor 2."
---

## Enunciado

Calcula $\displaystyle \int_{-\pi/2}^{\pi/2}\left(x^2\operatorname{sen} x + \cos x\right)dx$.

## Solución

1. Separamos el integrando en una parte impar y una parte par:

   $$
   \int_{-\pi/2}^{\pi/2} x^2\operatorname{sen} x\,dx + \int_{-\pi/2}^{\pi/2} \cos x\,dx
   $$

2. **Parte impar**: $x^2\operatorname{sen} x$ es impar (par por impar), porque $(-x)^2\operatorname{sen}(-x) = -x^2\operatorname{sen} x$. En un intervalo simétrico su integral es $0$: las dos áreas sombreadas de la gráfica se cancelan.
3. **Parte par**: $\cos x$ es par, y para una función par

   $$
   \int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx
   $$

   Entonces

   $$
   \int_{-\pi/2}^{\pi/2} \cos x\,dx = 2\int_{0}^{\pi/2} \cos x\,dx = 2\Big[\operatorname{sen} x\Big]_{0}^{\pi/2} = 2(1 - 0) = 2
   $$

4. Total: $0 + 2 = 2$.

**Resultado final:** $\displaystyle \int_{-\pi/2}^{\pi/2}\left(x^2\operatorname{sen} x + \cos x\right)dx = 2$
