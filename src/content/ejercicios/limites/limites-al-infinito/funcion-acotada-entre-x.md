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

1. **Problema**: $\operatorname{sen} x$ no tiene límite cuando $x \to \infty$ (oscila), así que no sirve la propiedad del cociente. Pero está acotado.
2. **Acotamos**: para todo $x$, $-1 \le \operatorname{sen} x \le 1$. Dividimos entre $x > 0$ (no cambia el sentido):

   $$
   -\frac{1}{x} \le \frac{\operatorname{sen} x}{x} \le \frac{1}{x}
   $$

3. **Límite de las cotas**:

   $$
   \lim_{x \to \infty} \left(-\frac{1}{x}\right) = 0, \qquad \lim_{x \to \infty} \frac{1}{x} = 0
   $$

4. **Teorema del encaje**: la función queda atrapada entre dos expresiones que tienden a $0$, así que su límite es $0$. Regla: acotada por algo que tiende a $0$ da $0$.

**Resultado final:** $\displaystyle \lim_{x \to \infty} \frac{\operatorname{sen} x}{x} = 0$
