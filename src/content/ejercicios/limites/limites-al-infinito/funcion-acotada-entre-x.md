---
titulo: "Función acotada dividida entre x"
tema: "limites"
seccion: "limites-al-infinito"
dificultad: "basico"
metodo: "Teorema del encaje"
orden: 7
grafica:
  ubicacion: "solucion"
  x: [0, 30]
  y: [-0.4, 1.1]
  curvas:
    - expr: "sen(x)/x"
      etiqueta: 'y = \dfrac{\operatorname{sen} x}{x}'
      desde: 0.01
    - expr: "1/x"
      etiqueta: 'y = \pm\dfrac{1}{x}'
      estilo: "referencia"
      desde: 0.9
    - expr: "-1/x"
      estilo: "referencia"
      desde: 0.9
  descripcion: "sen x / x oscila entre −1/x y 1/x (punteadas), que tienden a 0; por eso el límite al infinito es 0."
---

## Enunciado

Calcula el siguiente límite:

$$
\lim_{x \to \infty} \frac{\operatorname{sen} x}{x}
$$

## Solución

1. El seno no tiene límite cuando $x \to \infty$ (oscila entre $-1$ y $1$), así que no se puede aplicar la propiedad del cociente. Pero es una función acotada.
2. Para todo $x$: $-1 \le \operatorname{sen} x \le 1$. Dividiendo entre $x > 0$ (no cambia el sentido de las desigualdades): $-\frac{1}{x} \le \frac{\operatorname{sen} x}{x} \le \frac{1}{x}$.
3. Las cotas cumplen $\displaystyle \lim_{x \to \infty} \left(-\frac{1}{x}\right) = 0$ y $\displaystyle \lim_{x \to \infty} \frac{1}{x} = 0$.
4. Por el teorema del encaje, $\displaystyle \lim_{x \to \infty} \frac{\operatorname{sen} x}{x} = 0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{\operatorname{sen} x}{x} = 0$
